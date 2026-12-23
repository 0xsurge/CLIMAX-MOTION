"""Build a self-signed .zxp from a CEP extension folder, without Adobe's ZXPSignCmd.
Layout and signature follow the UCF/AIR package format that ZXPSignCmd writes:
mimetype first (stored), the files, and META-INF/signatures.xml (XML-DSig, RSA-SHA256 over a
Manifest of SHA-256 file digests, self-signed X.509 certificate in KeyInfo).
Usage: python3 make_zxp.py <extension_dir> <out.zxp> [key_dir]"""
import sys, os, base64, hashlib, zipfile, datetime
from lxml import etree
from cryptography import x509
from cryptography.x509.oid import NameOID, ExtendedKeyUsageOID
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa, padding

src, out = sys.argv[1], sys.argv[2]
keydir = sys.argv[3] if len(sys.argv) > 3 else os.path.dirname(os.path.abspath(out))
MIME = b'application/vnd.adobe.air-ucf-package+zip'
DS = 'http://www.w3.org/2000/09/xmldsig#'
C14N = 'http://www.w3.org/TR/2001/REC-xml-c14n-20010315'
SHA256 = 'http://www.w3.org/2001/04/xmlenc#sha256'
RSASHA256 = 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256'

# key and certificate (made once, reused so updates keep the same signer)
kp, cp = os.path.join(keydir, 'zxp_key.pem'), os.path.join(keydir, 'zxp_cert.pem')
if os.path.exists(kp):
    key = serialization.load_pem_private_key(open(kp, 'rb').read(), None)
    cert = x509.load_pem_x509_certificate(open(cp, 'rb').read())
else:
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COUNTRY_NAME, 'NG'), x509.NameAttribute(NameOID.STATE_OR_PROVINCE_NAME, 'Lagos'),
                      x509.NameAttribute(NameOID.ORGANIZATION_NAME, 'Climax Motion'), x509.NameAttribute(NameOID.COMMON_NAME, 'Climax Motion')])
    now = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=1)
    cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name).public_key(key.public_key())
            .serial_number(x509.random_serial_number()).not_valid_before(now).not_valid_after(now + datetime.timedelta(days=3650 * 3))
            .add_extension(x509.BasicConstraints(ca=False, path_length=None), critical=True)
            .add_extension(x509.KeyUsage(True, False, False, False, False, False, False, False, False), critical=True)
            .add_extension(x509.ExtendedKeyUsage([ExtendedKeyUsageOID.CODE_SIGNING]), critical=False)
            .sign(key, hashes.SHA256()))
    open(kp, 'wb').write(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
    open(cp, 'wb').write(cert.public_bytes(serialization.Encoding.PEM))

files = []
for root, dirs, fs in os.walk(src):
    dirs[:] = sorted(d for d in dirs if not d.startswith('.') and d != 'META-INF')
    for f in sorted(fs):
        if f.startswith('.'): continue
        p = os.path.join(root, f); files.append((os.path.relpath(p, src).replace(os.sep, '/'), open(p, 'rb').read()))

b64 = lambda b: base64.b64encode(b).decode()
E = lambda parent, tag, **a: etree.SubElement(parent, '{%s}%s' % (DS, tag), **a)
sigs = etree.Element('signatures')
sig = etree.SubElement(sigs, '{%s}Signature' % DS, Id='PackageSignature', nsmap={None: DS})
si = E(sig, 'SignedInfo')
E(si, 'CanonicalizationMethod', Algorithm=C14N); E(si, 'SignatureMethod', Algorithm=RSASHA256)
ref = E(si, 'Reference', URI='#PackageContents'); E(E(ref, 'Transforms'), 'Transform', Algorithm=C14N)
E(ref, 'DigestMethod', Algorithm=SHA256); dv = E(ref, 'DigestValue')
sv = E(sig, 'SignatureValue', Id='PackageSignatureValue')
E(E(E(sig, 'KeyInfo'), 'X509Data'), 'X509Certificate').text = b64(cert.public_bytes(serialization.Encoding.DER))
man = E(E(sig, 'Object'), 'Manifest', Id='PackageContents')
for name, data in [('mimetype', MIME)] + files:
    r = E(man, 'Reference', URI=name); E(r, 'DigestMethod', Algorithm=SHA256); E(r, 'DigestValue').text = b64(hashlib.sha256(data).digest())
dv.text = b64(hashlib.sha256(etree.tostring(man, method='c14n')).digest())
sv.text = b64(key.sign(etree.tostring(si, method='c14n'), padding.PKCS1v15(), hashes.SHA256()))
xml = etree.tostring(sigs, xml_declaration=True, encoding='UTF-8', standalone=False)

with zipfile.ZipFile(out, 'w') as z:
    z.writestr(zipfile.ZipInfo('mimetype'), MIME, compress_type=zipfile.ZIP_STORED)
    for name, data in files: z.writestr(name, data, compress_type=zipfile.ZIP_DEFLATED)
    z.writestr('META-INF/signatures.xml', xml, compress_type=zipfile.ZIP_DEFLATED)

# self-check: re-open, re-digest every file, verify the signature with the embedded certificate
z = zipfile.ZipFile(out); doc = etree.fromstring(z.read('META-INF/signatures.xml')); ns = {'d': DS}
for r in doc.iterfind('.//d:Manifest/d:Reference', ns):
    assert b64(hashlib.sha256(z.read(r.get('URI'))).digest()) == r.find('d:DigestValue', ns).text, r.get('URI')
m = doc.find('.//d:Manifest', ns); s = doc.find('.//d:SignedInfo', ns)
assert b64(hashlib.sha256(etree.tostring(m, method='c14n')).digest()) == s.find('.//d:DigestValue', ns).text
c = x509.load_der_x509_certificate(base64.b64decode(doc.find('.//d:X509Certificate', ns).text))
c.public_key().verify(base64.b64decode(doc.find('d:Signature/d:SignatureValue', ns).text), etree.tostring(s, method='c14n'), padding.PKCS1v15(), hashes.SHA256())
print('built and verified', out, len(files), 'files; first entry:', z.namelist()[0])
