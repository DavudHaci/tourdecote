# Tour de Cote: Fransa üçün mərc saytları və mərcin real qiyməti

Next.js (App Router) saytıdır, bütün səhifələr build vaxtı statik yığılır. Node.js 20.9+ lazımdır.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # site.config.json yoxlaması
npm run build   # ciddi yoxlama + next build
```

- `site.config.json`: brendlər, linklər, naşir və hostinq məlumatı. `content/notes.json`: ANJ qərarlarının xülasələri.
- `app/`: səhifələr (qovluğun adı ünvandır, məsələn `app/aide.html` → `/aide.html`). Brend səhifələri `app/[slug]` qovluğundan yaranır.
- `components/`: alətlər və ümumi hissələr. `public/`: şrift və Hökumət loqosu.

Vercel `main` budağına hər push-dan sonra saytı özü yığır.

## Yayımdan əvvəl

1. `site.config.json` faylını doldurun.
   - **Məcburi:** `domain` (yalnız ad, `https://` olmadan; Vercel-də əsas olan ünvan, indi `www.tourdecote.com`), `publisher.name`, `publisher.email`. Bunlar boşdursa build dayanır.
   - **Fransa qanunu istəyir, Google yox:** naşirin ünvanı, qeydiyyat nömrəsi, telefonu, məsul şəxs (`director`), hostinqin adı, ünvanı, telefonu və Hökumət loqosu (`governmentLogo`). Boş olanda build xəbərdarlıq edir, amma dayanmır.
   - Qalan boş sahələr könüllüdür, cümləsi saytda görünmür.
2. ANJ reyestrini yenidən yoxlayın və `registerCheckedOn` tarixini yeniləyin: https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees
3. Operator linklərini Fransadan açın. Genybet və PMU saytda göstərilmir, çünki açılan səhifənin idman mərcləri olduğu təsdiqlənməyib. Uyğun səhifə tapsanız, `linkOut: true` və `listed: true` edin.
4. `npm run build` işlədin. Məcburi sahə boşdursa və ya reyestr tarixi 30 gündən köhnədirsə, build dayanır. Vercel-də də belədir: canlı sayt işləməyə davam edir, amma yeni versiya reyestr yoxlanana qədər çıxmır.

## Affiliate linki əlavə edəndə

Saytda yazılıb ki, göstərilən hər brendlə affiliate müqaviləsi var (`lib/site.js`, `money`). Müqaviləsi olmayan brendi `listed: true` etməyin, müqavilə bitəndə isə brendi çıxarın.

`affiliateUrl` yazılan kimi brendin kartındakı və brendin öz səhifəsindəki (`operateur-….html`) düymə bu linkə keçir və yanında "Publicité" yazılır. Link olmayanda düymə operatorun rəsmi saytını açır. Brend məlumatları da `site.config.json` faylından gəlir.

- `affiliateUrl` operatorun öz saytına gedirsə, başqa heç nə lazım deyil.
- Link şəbəkənin tracker domeninə gedirsə, `affiliateFinalUrl` (real açılan ünvan, operatorun öz domenində) və `affiliate.allowedHosts` (tracker domenləri) da məcburidir, əks halda build dayanır. `affiliate.networks` sahəsinə şəbəkənin adını yazın.
- `heldAffiliateUrl` saxlanmış linkdir, saytda işləmir (Genybet: at yarışı səbəbilə).

`googleTagId` yalnız `AW-` teqini qəbul edir və razılıqdan sonra yüklənir.

## Dəyişməyin

- Aşağıdakı sarı xəbərdarlıq zolağının mətni və formatı 11 iyul 2023 tarixli qərarın əlavəsindən götürülüb.
- Footer-dəki "Tous les liens sortants..." cümləsini Google aqreqatorlardan tələb edir.
- Saytda yalnız `listed: true` olan operatorlar görünür (indi 4: Betsson, bwin, CircusBet, DAZN Bet). Qalanları `site.config.json` faylında saxlayın: ünvan yoxlayıcısı onları tanımalıdır, yoxsa qanuni saytı şübhəli göstərər.
- Siyahının seçmə və kommersiya xarakterli olduğunu deyən cümlələri silməyin.
- Siyahıya ANJ reyestrində olmayan sayt və ya onlayn kazino əlavə etməyin.
- "Protections" səhifəsindəki qeydlər ANJ-nin 22 yanvar 2026 tarixli qərarlarının xülasəsidir. Yeni qərar çıxanda `live`, `liveNote`, `decision` və `decisionUrl` sahələrini birlikdə yeniləyin. Brend səhifələrindəki xülasələr və müqayisə cədvəli `content/notes.json` faylındadır: eyni tənqid bir neçə operatora aiddirsə, hamısında eyni yazın.

## Google Ads sertifikatı

- Reklamın ünvanı kimi ana səhifəni və ya `protections.html` səhifəsini verin, brend səhifəsini yox.
- Domen sizin mülkiyyətinizdə olmalıdır, pulsuz subdomen olmaz.
- Fransa üzrə "online gambling-promoting content" müraciəti edin (Help Center forması, bəzi hesablarda Admin > Policy > Account).
- Sertifikat gəlməmiş reklam açmayın. Əhəmiyyətli dəyişiklikdən sonra yenidən müraciət lazımdır.

Qayda: https://support.google.com/adspolicy/answer/15132179

Roboto şrifti SIL Open Font License ilə paylanır (`public/roboto-LICENSE.txt`).
