# fplus-muhasebe-web

F(+) Muhasebe programının telefonda ve bilgisayarda açılan HTML sürümü için yayın deposu.

- **Bu depoda yalnız program kodu bulunur.** Muhasebe verisi, yedek, parola veya anahtar bu depoya hiçbir zaman girmez. Veri yalnızca kullanıcının cihazında (tarayıcının IndexedDB belleği) durur.
- Asıl geliştirme, belgeler ve testler gizli `Fplus_muhasebe` deposundadır. Bu depo, oradaki kararlara göre (SYNAPSE H-16, H-17, H-19, H-21) yalnız yayın içindir.
- Şu anki sürüm: **Aşama 1 çekirdek** (`version.json`). PIN ve kilit, masaüstü yedeğini açma ve yedek alma, şube özetli durum ekranı. Ana Sayfa ve kayıt girişi sonraki sürümlerde.
- Bu dosyalar `Fplus_muhasebe` deposundaki `web/build.py` ile üretilir; burada elle düzenlenmez.
- Program ve SQLite altyapısı [sql.js](https://github.com/sql-js/sql.js) (MIT lisansı) dosyanın içine gömülüdür; sayfa internetten başka bir şey yüklemez.

Adres: https://muhammetacikgoza15-byte.github.io/fplus-muhasebe-web/

— Claude | 2026-12-29
