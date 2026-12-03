// Consult/referral catalog. Urgency (cito/elektif) is chosen when the action is taken.
import { baris } from "./bangun.mjs";

const T = `
== Penyakit dalam
sp-pd | Penyakit dalam (umum)
sp-kardio | Jantung dan pembuluh darah
sp-paru | Pulmonologi
sp-gastro | Gastroenterohepatologi (PD)
sp-endo | Endokrin-metabolik (PD)
sp-ginjal | Ginjal-hipertensi (PD)
sp-hemato | Hematologi-onkologi medik
sp-tropik | Penyakit tropik-infeksi
sp-rheum | Reumatologi
== Bedah
sp-bedah | Bedah umum
sp-bdigestif | Bedah digestif
sp-btkv | Bedah toraks-kardiovaskular
sp-bsaraf | Bedah saraf
sp-uro | Urologi
sp-orto | Ortopedi dan traumatologi
sp-bplastik | Bedah plastik
sp-banak | Bedah anak
sp-bonko | Bedah onkologi
== Lainnya
sp-anak | Anak
sp-og | Obstetri dan ginekologi
sp-saraf | Neurologi
sp-jiwa | Psikiatri
sp-mata | Mata
sp-tht | THT-KL
sp-kulit | Dermatologi dan venereologi
sp-anes | Anestesi dan terapi intensif
sp-rad | Radiologi
sp-rm | Rehabilitasi medik
sp-gizi | Gizi klinik
sp-gigi | Gigi dan mulut
sp-forensik | Forensik
`;

export default baris(T).map(([grup, [id, nama]]) => ({ id, grup, nama }));
