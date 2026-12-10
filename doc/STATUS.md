# STATUS — Güncel Durum

> `/com_read_doc` oturum başında okur, `/com_wrapup` oturum sonunda günceller.
> **Biten madde buradan silinir.** Geçmişin cevabı `git log`. Tarihler mutlak (YYYY-MM-DD).

## Şu an

- **Faz**: M1 bitti (100 olay yazıldı, 2026-12-10'da canlı sitemap'te **98 yayında**; kalan 2 muhtemelen
  incelemede). Şimdi **Faz Q (doğruluk)** ve **Kırgızcanın baştan yazımı**.
- **Kırgızca hat** (ADR-040, PR #23): gecede 10 yayındaki olay, olay başına bir `claude -p` oturumu
  (Opus 5.5), çıktı `backend/content/ky/<slug>.md` → PR → merge = canlı. ~10 gecede 98 olay.
- **Olay yazma hattı** (ADR-039): 100'lük liste 2026-11-28'de bitti; gece zamanlaması kaldırıldı, yalnızca
  elle. Uzatma (`extension-queue.json`) kullanıcının kararı.
- **Bulut**: Supabase **uchkun** `hsllmvouqayaccubodcl`, migration 0001-0004. Vercel prod, `main`
  push = deploy. Bulut admin `eldiiaralmazbekov@gmail.com`; şifre `backend/scripts/cloud-admin-password.sh
  <email>`. Yerel admin `admin@uchkun.local` / `uchkun-local-admin` (`create-admin.mjs`).
- **Yerel**: `colima start` → `cd backend && supabase start` → `cd web && npm run dev`.

## Açık işler

1. **Kırgızca hat**: PR #23 merge, ilk gece PR'ını oku; gerekirse `prompts/ky.md` ayarı.
2. **Sitede kırık olanlar** (`yol-haritasi.md` "Şimdi"): önce 15 MB'lık Commons görselleri, sonra
   bağlantılı yıllarda kaybolan "yaklaşık" (migration ister).
3. **Faz Q3**: yayındaki 98 olayın denetimi; ilk yedi hata elimizde (Uluğ Bey, Haber-Bosch, Rutherford).
   Q1/Q2 (iddia defteri, bağımsız doğrulayıcı) yalnızca liste uzatılırsa gerekir; Q3'ün doğrulayıcısı Q2.

## Kullanıcıdan bekleyen

1. **PR #23'ü merge et** ve GitHub → Settings → Actions → General → "Allow GitHub Actions to create and
   approve pull requests" aç (kapalıysa Telegram PR açma bağlantısı getirir).
2. **Üç olaydaki yedi hatayı düzelt ya da Q3'ü bekle.** Bulgular `backend/content/audit/` altında.
3. **Kırgızca sözlükte 21 giriş `"confidence": "check"`** ve bir Kırgızca okuyucu (S13).
4. Canlıda şifre sıfırlama hiç denenmedi (gerçek e-posta yollar, bulut admin şifresini değiştirir).

**Bloklayan**: yok.

## Yaşayan notlar

- **Silinen 43 olayın tek kopyası** `backend/backup/2026-09-05T18-22-35Z/` (gitignore'da, 572 KB).
  İçeriği sayılarak doğrulandı: 43 olay, 150 bağlantı, 273 kaynak. **Silme.**
  Dump `COPY` değil çok satırlı `INSERT` üretiyor — satır sayarken buna dikkat.
  **Geri yükleme hâlâ hiç denenmedi** (`roles.sql` → `schema.sql` → `data.sql`); denenmemiş yedek
  yedek sayılmaz.
- Kutu anahtar sözcükleri **İngilizce**: `note, tip, important, warning, caution, theory`. Türkçe
  karşılığı yok; kutunun içi hedef dilde yazılır.
- Doğrudan SQL yazmak uygulamanın önbelleğini **atlar**; geri düşüş 300 saniye. Admin'den yayınlamak
  `updateTag` çağırdığı için anında etki eder. `sitemap.xml` saatte bir yenilenir.
- Admin'de **bir dili boşaltmak o çeviriyi silmez** (ADR-034). `saveEvent` işlem değil: yarıda kalan
  kayıt aynı formdan tekrar kaydedince onarılır.
- Liste araması, eksik dil filtresi ve sıralama bellekte çalışıyor; olay sayısı bir sayfayı aşarsa
  SQL'e taşınmalı (`lib/admin/events.ts`).
- Yerel DB'de 10 seed olayı `published` — bunlar içerik değil, **e2e fikstürü**. Karıştırma. Hattın
  kuyruk konumu da bu yüzden yerelde yanlış çıkar; `next-event.mjs` hedefi yerel görürse uyarı basar.
- Bulut veritabanına bu makineden erişim yok (`backend/.env.pipeline` yok, Supabase MCP yetkisiz).
  Yayındaki durumu canlı site ve `sitemap.xml` söyler.
- e2e spec **dosyaları paralel** koşar ve aynı veritabanını paylaşır: `admin-publish` yayınlarken olay
  sayısı 11 olur. Olay sayısına dayanan iddia yazma (`2 of 10` yerine `/^2 of /`). Ayrıca tuşa basan
  test önce hidrasyonu beklemeli; `?event=` efektinin oturması iyi bir işaret.
- `supabase db push` bu ortamda engelli (üretime yazar); kullanıcı kendi çalıştırır.
- Vercel preview'ları giriş korumalı; canlı davranış için yerel üretim build'ini bulut Supabase'e bağla
  (`vercel env pull` → `next start`). Teknik tuzaklar `mimari.md`'nin sonunda.

## Son oturum — 2026-12-10

- STATUS 2,5 ay eskiydi: liste 11-28'de bitmiş, hat o günden beri her gece boş koşup "liste bitti"
  diyordu. Gece zamanlaması kaldırıldı; dokümanlardan bitmiş M1 ve eski hat temposu silindi.
- Kullanıcı Kırgızcayı okuyamadı → **Kırgızca yeniden yazım hattı** (ADR-040, PR #23). Ömer Hayyam ile
  bir deneme koşusu kontrollerden geçti (~2 dk); kalitesine kullanıcı karar verecek.
- Mevcut 100 Kırgızca metnin başlıkları tutarsızdı (aynı bölüm için 4-5 başlık); artık sabit dört başlık.
