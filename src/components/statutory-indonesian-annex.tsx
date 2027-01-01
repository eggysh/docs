/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import * as React from "react"
import { Separator } from "@/components/ui/separator"

export interface StatutoryIndonesianSection {
  readonly title: string
  readonly body: string
}

const TERMS_SECTIONS_ID: readonly StatutoryIndonesianSection[] = [
  {
    title: "1. Lisensi Dokumentasi Sumber Terbuka MIT",
    body: "Seluruh dokumentasi publik, panduan, dan referensi CLI yang diterbitkan pada @eggysh/docs disediakan di bawah Lisensi MIT (Hak Cipta (c) 2026 Eggy; penulis Muhammad Rendra) untuk tujuan informasi dan referensi pengembang.",
  },
  {
    title: "2. Referensi Informasi & Penafian \"SEBAGAIMANA ADANYA\"",
    body: "Perintah CLI, cetak biru arsitektur, cuplikan konfigurasi, dan panduan keamanan disediakan \"SEBAGAIMANA ADANYA\" tanpa jaminan apa pun, baik tersurat maupun tersirat, serta bukan merupakan nasihat hukum, pajak, atau audit keamanan tersertifikasi. Jangan pernah menyimpan rahasia, kunci privat, atau token akses di repositori publik maupun formulir masukan.",
  },
  {
    title: "3. Merek Dagang Pihak Ketiga & Non-Afiliasi",
    body: "Seluruh nama produk, logo, dan merek dagang pihak ketiga yang disebutkan dalam dokumentasi ini merupakan milik masing-masing pemiliknya, dikecualikan dari lisensi MIT, dan digunakan semata-mata untuk identifikasi interoperabilitas teknis.",
  },
  {
    title: "4. Hukum yang Mengatur, Arbitrase SIAC Singapura & Kontak",
    body: "Penggunaan layanan terkelola Eggy diatur oleh Ketentuan Layanan Eggy berdasarkan Hukum Republik Singapura (mengecualikan CISG PBB) dengan penyelesaian sengketa melalui Arbitrase Internasional berbahasa Inggris di Singapura berdasarkan Aturan SIAC (Konvensi New York 1958), tanpa mengurangi hak perlindungan konsumen wajib setempat yang tidak dapat dikesampingkan.",
  },
]

const PRIVACY_SECTIONS_ID: readonly StatutoryIndonesianSection[] = [
  {
    title: "1. Postur Pembacaan Publik Tanpa Akun & Planet49 / Sec-GPC",
    body: "Eggy Docs dapat dibaca secara publik tanpa akun pengguna, tanpa pengumpulan kredensial pribadi, menghormati sinyal Global Privacy Control (Sec-GPC: 1), serta menonaktifkan penyimpanan preferensi UI non-esensial secara bawaan hingga pengguna memberikan persetujuan eksplisit melalui menu Cookie.",
  },
  {
    title: "2. Pengiriman Masukan Sukarela & Pembatasan Tujuan",
    body: "Apabila Anda mengirim masukan melalui formulir Feedback (POST /api/feedback), kami hanya memproses topik, pesan masukan, jalur halaman, alamat email balasan opsional yang Anda berikan, serta penghitung batas laju IP sementara untuk pencegahan penyalahgunaan. Data masukan tidak pernah dijual atau digunakan untuk melatih model AI/ML.",
  },
  {
    title: "3. Subprosesor, Wilayah Penyimpanan & Hak Penghapusan Data",
    body: "Pengiriman hosting dan email masukan opsional diproses melalui subprosesor terverifikasi (Vercel Inc. dan Resend Inc.) melalui TLS 1.3. Anda dapat mengajukan akses atau penghapusan korespondensi masukan sesuai tenggat undang-undang perlindungan data yang berlaku (termasuk GDPR 30 hari, CCPA/CPRA 45 hari, LGPD 15 hari, PDPA Singapura, serta UU PDP Indonesia 3 x 24 jam) melalui portal Eggy Support.",
  },
]

export function StatutoryIndonesianAnnex({
  kind,
}: {
  readonly kind: "terms" | "privacy"
}) {
  const isTerms = kind === "terms"
  const sections = isTerms ? TERMS_SECTIONS_ID : PRIVACY_SECTIONS_ID
  const summaryLabel = isTerms
    ? "Supplemental Statutory Translation Annex — Bahasa Indonesia (Ketentuan Layanan Eggy Docs)"
    : "Supplemental Statutory Translation Annex — Bahasa Indonesia (Kebijakan Privasi Eggy Docs)"
  const preamble = isTerms
    ? "Lampiran terjemahan domisili penerbit (UU RI No. 24 Tahun 2009 Pasal 31). Versi Bahasa Inggris di atas berlaku sebagai teks utama yang diatur berdasarkan Hukum Republik Singapura dengan arbitrase internasional SIAC berkedudukan di Singapura (Konvensi New York 1958)."
    : "Lampiran terjemahan domisili penerbit (UU PDP No. 27 Tahun 2022 & UU RI No. 24 Tahun 2009 Pasal 31). Versi Bahasa Inggris di atas tetap menjadi standar internasional utama sejauh diizinkan oleh hukum yang berlaku."

  return (
    <details
      id="bahasa-indonesia"
      lang="id"
      className="rounded-2xl border border-border bg-muted/20 p-4"
    >
      <summary className="cursor-pointer font-heading text-sm font-medium text-foreground">
        {summaryLabel}
      </summary>
      <div className="mt-3 space-y-4 text-xs leading-relaxed text-muted-foreground">
        <p>{preamble}</p>
        {sections.map((section) => (
          <div key={section.title} className="space-y-1.5">
            <Separator />
            <h3 className="pt-2 font-heading text-sm font-semibold text-foreground">
              {section.title}
            </h3>
            <p>{section.body}</p>
          </div>
        ))}
      </div>
    </details>
  )
}
