# DayAura

Je eigen kalender, in de stijl van TimeAura en FinAura: één bestand (`index.html`), werkt offline als app op je gsm (PWA), en je gegevens staan op je toestel en desgewenst in je eigen Google Drive.

## Wat zit erin

- **Vandaag**: cyclusring (cyclusdag, fase, volgende menstruatie, vruchtbare dagen), snelknoppen om te registreren, medicatie om af te vinken, je afspraken van vandaag en morgen uit Google Agenda.
- **Kalender**: maandoverzicht met menstruatie, verwachte menstruatie, vruchtbare dagen, eisprong, je registraties en Google-afspraken. Tik op een dag voor alle details en om iets toe te voegen.
- **Cyclus**: voorspellingen voor de volgende maanden, gemiddelde/kortste/langste cyclus, vorige cycli, temperatuurgrafiek, meest voorkomende symptomen.
- **Medicatie**: medicijnen met tijdstippen (dagelijks of om de x dagen), "als nodig"-medicatie, therapietrouw over 30 dagen, geschiedenis.
- **Registraties**: menstruatie (spotting/licht/normaal/hevig), symptomen, stemming, seks (bescherming + extra), medicatie, temperatuur, dagboek, plus **eigen registraties** (afvinken, getal met eenheid, schaal 1–5, tekst).
- **Instellingen**: Google-koppeling (agenda kiezen, Drive-sync), standaard cycluswaarden, snelknoppen, pincode, licht/donker, back-up (JSON) en CSV-export.

### Hoe de voorspelling werkt

Bloedingsdagen die minder dan 3 dagen uit elkaar liggen vormen één menstruatie (spotting telt niet). De cycluslengte is het gemiddelde van je laatste 6 cycli tussen 15 en 60 dagen; zonder historiek gebruikt DayAura de waarden uit Instellingen (standaard 28/5). De eisprong wordt geschat op 14 dagen (luteale fase, instelbaar) voor de volgende menstruatie; vruchtbaar = 5 dagen ervoor tot 1 dag erna. Het is een schatting, geen anticonceptie.

## Google koppelen (eenmalig)

DayAura gebruikt dezelfde soort koppeling als TimeAura. In `index.html` staat nu de client-ID van TimeAura. Die werkt als DayAura op **dezelfde website** (origin) draait, bv. `https://elsjespers.github.io/TimeAura/dayaura/`. Dan moet je in de [Google Cloud Console](https://console.cloud.google.com/) van dat project nog:

1. **APIs & Services → Library**: zet de **Google Calendar API** aan (de Drive API staat al aan voor TimeAura).
2. **OAuth consent screen → Data access/Scopes**: voeg `.../auth/calendar.readonly` toe.
3. Staat de app in *Testing*, zet je eigen Google-account bij **Test users**. (Voor persoonlijk gebruik volstaat dat; `calendar.readonly` is een "gevoelige" scope, dus publiceren voor iedereen vraagt een verificatie door Google.)
4. Draait DayAura op een **ander adres** (bv. Netlify of een eigen repository), voeg dat adres toe onder **Credentials → je OAuth client → Authorized JavaScript origins**, of maak een nieuwe client-ID en zet die in `window.DAYAURA_GOOGLE_CLIENT_ID` bovenaan `index.html`.

DayAura bewaart zijn Drive-bestand als `dayaura.json`, los van `timeaura.json`.

## Lokaal testen

```
cd dayaura && python3 -m http.server 8000
```
en open http://localhost:8000 (voeg `http://localhost:8000` toe als JavaScript origin als je Google lokaal wil testen).
