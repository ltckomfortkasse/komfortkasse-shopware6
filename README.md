# Komfortkasse-Plugin für Shopware 6

Das Komfortkasse-Plugin für Shopware 6 automatisiert den Zahlungsabgleich für **Vorkasse, Rechnung und Nachnahme**. Komfortkasse ordnet eingehende Überweisungen automatisch den offenen Bestellungen Ihres Shops zu und setzt den Bestellstatus, sobald das Geld da ist. Das Plugin ergänzt die Anbindung des Shopware-Shops an Komfortkasse über die Admin-API von Shopware; den Abgleich mit dem Bankkonto übernimmt Komfortkasse. Der Quellcode in diesem Repository setzt Shopware ab Version 6.7 voraus.

[Komfortkasse für Shopware](https://komfortkasse.eu/shopsysteme/shopware/) · [Kostenlos registrieren](https://ssl.komfortkasse.eu/public/register.jsf) · [Installationsanleitung](https://komfortkasse.freshdesk.com/support/solutions/articles/14000121818) · [Hilfe & Dokumentation](https://komfortkasse.freshdesk.com/support/solutions/14000075022) · [Plugin im Shopware Store](https://store.shopware.com/de/ltc7075454456583f/zahlungsabgleich-bankabgleich-vollautomatisch-fuer-vorkasse-rechnung-nachnahme.html)

## Eckdaten

| Merkmal | Angabe |
|---|---|
| Shopsystem | [Shopware](https://www.shopware.com/de/) 6 |
| Unterstützte Versionen | Shopware 6 ab Version 6.7 (`shopware/core` `^6.7` in `composer.json`) |
| Zahlungsarten | Vorkasse (Vorauskasse, Banküberweisung), Rechnung (Kauf auf Rechnung), Nachnahme |
| Aufgabe des Plugins | Meldet neue und geänderte Bestellungen sofort an Komfortkasse und zeigt in der Bestellansicht der Administration die Zahlungen aus Komfortkasse, dazu die Schaltflächen „In Komfortkasse öffnen“ und „Rückerstattung erfassen“. Bestellungen, Bestellstatus und Zahlungsstatus tauscht Komfortkasse über die Admin-API von Shopware aus. |
| Anbindung | Integration in Shopware (Einstellungen → System → Integrationen); Zugangs-ID und Sicherheitsschlüssel tragen Sie im Komfortkasse-Account ein |
| Bezugsquelle | [Shopware Store](https://store.shopware.com/de/ltc7075454456583f/zahlungsabgleich-bankabgleich-vollautomatisch-fuer-vorkasse-rechnung-nachnahme.html), Name „Zahlungsabgleich/Bankabgleich vollautomatisch für Vorkasse, Rechnung, Nachnahme“. In der Shopware-Administration heißt das Plugin „Komfortkasse“ (technischer Name `LtcKomfortkasse6`). |
| Für wen | Betreiber von Shopware-6-Shops und Agenturen, die solche Shops betreuen |
| Kosten | Das Plugin ist kostenlos, auch im Shopware Store. Für Komfortkasse gelten die [Preise](https://komfortkasse.eu/preise/) auf komfortkasse.eu. |
| Anbieter | LTC Information Services GmbH, [komfortkasse.eu](https://komfortkasse.eu/) |

## Was ist Komfortkasse?

Komfortkasse ist ein Online-Dienst der LTC Information Services GmbH, der Zahlungen per Banküberweisung für Onlineshops automatisiert. Komfortkasse ruft die Zahlungseingänge vom Bankkonto ab, ordnet sie den offenen Bestellungen zu und meldet den Zahlungsstatus an den Shop zurück. Der Dienst richtet sich an Online-Händler in Deutschland, Österreich und der Schweiz.

Komfortkasse unterstützt die Zahlungsarten, bei denen das Geld per Überweisung kommt:

- [Vorkasse](https://komfortkasse.eu/loesungen/vorkasse/): Der Käufer überweist vor dem Versand. Komfortkasse prüft den Zahlungseingang und setzt den Bestellstatus im Shop automatisch.
- [Rechnung](https://komfortkasse.eu/loesungen/rechnung/): Die Ware wird sofort geliefert, der Käufer überweist danach. Komfortkasse überwacht die Zahlung und sendet bei Bedarf Zahlungserinnerungen und Mahnungen.
- [Nachnahme](https://komfortkasse.eu/loesungen/nachnahme/): Der Versanddienstleister kassiert bei der Zustellung und überweist den Betrag. Komfortkasse überwacht diese Überweisung.

### So funktioniert Komfortkasse mit Shopware 6

1. Komfortkasse liest die offenen Bestellungen über die Admin-API von Shopware in Ihren Komfortkasse-Account ein. Das Komfortkasse-Plugin meldet neue Bestellungen zusätzlich sofort.
2. Komfortkasse ist mit Ihrem Bankkonto verbunden ([unterstützte Banken](https://komfortkasse.eu/banken/)) und ordnet eingehende Zahlungen den Bestellungen zu.
3. Komfortkasse setzt die Bestellung in Shopware über die Admin-API auf den gewählten Bestell- und/oder Zahlungsstatus, sobald die Zahlung eingegangen ist, oder auf den Status für stornierte Bestellungen, wenn keine Zahlung kommt.

Komfortkasse versendet außerdem Zahlungserinnerungen an Käufer, behandelt Teil- und Überzahlungen und wickelt Rückerstattungen ab. Alle Funktionen sind auf [komfortkasse.eu](https://komfortkasse.eu/) beschrieben.

## Funktionen des Komfortkasse-Plugins für Shopware 6

Das Komfortkasse-Plugin für Shopware 6 überträgt selbst keine Bestelldaten und ändert keine Bestellungen. Komfortkasse liest die Bestellungen über die Admin-API von Shopware und setzt darüber den Bestell- und Zahlungsstatus. Zahlungsarten, Verkaufskanäle und Status stellen Sie im Komfortkasse-Account ein; im Plugin gibt es nur die Einstellung „Plugin aktivieren“.

- **Neue und geänderte Bestellungen sofort melden:** Das Plugin meldet eine Bestellung sofort an Komfortkasse, wenn sie angelegt wird, und wenn sich ihr Betrag, ihr Bestellstatus oder ihre Bestellnummer ändert. Auch wenn zu einer Bestellung ein Dokument entsteht, etwa eine Rechnung, meldet das Plugin die Bestellung, damit die Rechnungsnummer ohne Wartezeit bei Komfortkasse ankommt. Andere Änderungen, z. B. am Zahlungs- oder Versandstatus, meldet das Plugin nicht; sie übernimmt Komfortkasse beim regelmäßigen Abgleich über die Admin-API. Dazu nutzt das Plugin die Shopware-Events `order.written` und `document.written`.
- **Nur Kennungen, nur per HTTPS:** Eine Meldung enthält nur die ID der Bestellung, die Adressen (Domains) ihres Verkaufskanals sowie die IDs und technischen Kennungen der Zahlungsarten der Bestellung, keine Kunden- oder Adressdaten. Das Plugin sendet sie nur per HTTPS an `ssl.komfortkasse.eu`, ohne Weiterleitungen und mit einem kurzen Zeitlimit. Schlägt die Meldung fehl, bleibt die Bestellung davon unberührt; Komfortkasse übernimmt sie dann beim regelmäßigen Abgleich.
- **Zahlungen in der Bestellansicht:** Hat Komfortkasse Zahlungsdetails zu einer Bestellung übertragen, zeigt das Plugin in der Bestellansicht der Administration den Reiter „Komfortkasse“ mit der Karte „Zahlungen in Komfortkasse“: die zugeordneten Zahlungen mit Buchungsdatum, Betrag und Bankgebühren, ausgeführte und noch nicht ausgeführte Rückerstattungen, die Summe, den noch offenen Betrag, Mahngebühren und den Zeitpunkt der letzten Änderung. Die Daten stehen im Zusatzfeld (Custom Field) `komfortkasse` der Zahlungstransaktion (`order_transaction`); Komfortkasse schreibt es, das Plugin zeigt es nur an.
- **Schaltfläche „In Komfortkasse öffnen“:** Das Plugin ergänzt oben in der Bestellansicht eine Schaltfläche, die die Bestellung im Komfortkasse-Händlerbereich in einem neuen Fenster öffnet, nach der Anmeldung dort. Die Schaltfläche erscheint bei Bestellungen aus Verkaufskanälen, für die das Plugin aktiv ist, wenn die Bestellung eine der Zahlungsarten hat, die Komfortkasse für den Shop verarbeitet, oder Komfortkasse schon Zahlungsdetails übertragen hat. Hat Komfortkasse die Zahlungsarten noch nicht in die Konfiguration des Plugins geschrieben, erscheint sie bei allen Bestellungen. Der Link enthält Bestellnummer und Bestell-ID, damit auch bei gleichen Bestellnummern in mehreren Shops die richtige Bestellung öffnet.
- **Schaltfläche „Rückerstattung erfassen“:** In der Karte „Zahlungen in Komfortkasse“ öffnet das Plugin die Komfortkasse-Seite, auf der Sie eine Rückerstattung zur Bestellung anlegen. Die Schaltfläche erscheint nur, wenn Rückerstattungen für den Shop in Komfortkasse aktiviert sind, der Bestellung eine Zahlung zugeordnet ist und der Benutzer in Shopware Rückerstattungen anlegen darf (Recht `order_refund.creator`). Jeder Klick erzeugt ein Einmal-Token, von dem das Plugin nur einen SHA-256-Hash speichert. Komfortkasse prüft das Token über die Admin-API des Shops und verbraucht es beim Anlegen der Rückerstattung. Wird das Komfortkasse-Fenster geschlossen, lädt die Karte die Zahlungsdaten neu.
- **Vorhandene Zahlungsarten nutzen:** Das Plugin arbeitet mit den Zahlungsarten des Shops und fügt im Checkout keine eigene Zahlungsart hinzu. Welche Shopware-Zahlungsart Komfortkasse für Vorkasse, Rechnung und Nachnahme verwendet, wählen Sie im Komfortkasse-Account (Einstellung „Zahlungsart-ID“), für Vorkasse normalerweise die in Shopware vorhandene Zahlungsart „Banküberweisung / Vorkasse“.

### Einstellungen des Komfortkasse-Plugins in Shopware 6

Die Einstellung finden Sie in der Konfiguration des Komfortkasse-Plugins unter Erweiterungen → Meine Erweiterungen.

| Einstellung | Name | Voreinstellung | Wirkung |
|---|---|---|---|
| Plugin aktivieren | `LtcKomfortkasse6.config.active` | an | Schaltet die Sofortmeldungen an Komfortkasse und die Schaltfläche „In Komfortkasse öffnen“ ein. Lässt sich je Verkaufskanal setzen; ist sie für alle Verkaufskanäle aus, sendet das Plugin keine Meldungen. |

Komfortkasse schreibt die Zahlungsarten, die es für den Shop verarbeitet, in die Konfiguration des Plugins (`LtcKomfortkasse6.config.paymentMethods`: IDs, technische Kennungen oder technische Namen der Zahlungsarten). Sind Rückerstattungen für den Shop aktiviert, schreibt Komfortkasse zusätzlich die eigene Shop-ID dorthin (`LtcKomfortkasse6.config.refundLinkShopId`). Diese Werte erscheinen nicht in der Administration und werden nicht von Hand gepflegt.

### Routen der Admin-API

Das Komfortkasse-Plugin ergänzt die Admin-API von Shopware 6 um drei Routen. Wie alle Routen der Admin-API sind sie nur mit gültiger Anmeldung erreichbar und prüfen die Rechte des Benutzers bzw. der Integration.

| Route | Benötigte Rechte | Inhalt |
|---|---|---|
| `GET /api/_action/ltc-komfortkasse/order-link/{orderId}` | `order:read` | Link für „In Komfortkasse öffnen“, oder `null`, wenn das Plugin für den Verkaufskanal nicht aktiv ist oder die Bestellung nicht zu Komfortkasse gehört |
| `GET /api/_action/ltc-komfortkasse/refund-link/{orderId}` | `order:read`, `order_transaction_capture_refund:create` | Link für „Rückerstattung erfassen“ mit neuem Einmal-Token; mit `?check=1` nur die Angabe, ob die Schaltfläche erscheint |
| `POST /api/_action/ltc-komfortkasse/refund-link-token/verify` | `order:read` | Prüfung eines Einmal-Tokens durch Komfortkasse (Felder `orderId`, `token`, `maxAge`, `consume`); Antwort `{"valid": true}` oder `{"valid": false}` |

## Voraussetzungen

- Shopware 6 ab Version 6.7
- Ein Komfortkasse-Account ([kostenlos registrieren](https://ssl.komfortkasse.eu/public/register.jsf))
- Ein Bankkonto, das Sie mit Komfortkasse verbinden ([unterstützte Banken](https://komfortkasse.eu/banken/)), oder ein integriertes Bankkonto von Komfortkasse
- Eine Integration in Shopware für Komfortkasse, am besten mit Administrator-Zugriff. Eine eigene Rolle braucht mindestens Leserechte (read) auf `order`, `order_transaction`, `order_delivery`, `order_address`, `order_line_item`, `order_customer`, `customer`, `salutation`, `country`, `currency`, `language`, `locale`, `document`, `document_type`, `payment_method`, `state_machine`, `state_machine_state`, `sales_channel`, `sales_channel_domain` und `plugin` sowie Änderungsrechte (update) auf `order` und `order_transaction`. `order`: update ist nur nötig, wenn Komfortkasse den Bestellstatus ändern soll. Für die Schaltflächen „In Komfortkasse öffnen“ und „Rückerstattung erfassen“ braucht die Rolle zusätzlich update, create und delete auf `system_config`, denn Komfortkasse schreibt dafür seine Zahlungsarten und seine Shop-ID in die Konfiguration des Plugins.
- Aktive Zahlungsarten im Shop für die Zahlungsarten, die Komfortkasse übernehmen soll. Komfortkasse legt im Shop keine Zahlungsarten an.
- Für die Sofortmeldungen: die PHP-Erweiterung cURL und ausgehende HTTPS-Verbindungen vom Server zu `ssl.komfortkasse.eu`

## Installation in Shopware 6

Die Installation besteht aus fünf Schritten: das Plugin aus dem Shopware Store installieren, eine Integration in Shopware anlegen, deren Zugangsdaten im Komfortkasse-Account hinterlegen, Zahlungsarten und Status wählen und den Shop verbinden.

1. **Plugin installieren:** Das Plugin [„Zahlungsabgleich/Bankabgleich vollautomatisch für Vorkasse, Rechnung, Nachnahme“](https://store.shopware.com/de/ltc7075454456583f/zahlungsabgleich-bankabgleich-vollautomatisch-fuer-vorkasse-rechnung-nachnahme.html) kostenlos im Shopware Store erwerben und in der Administration unter Erweiterungen → Meine Erweiterungen installieren und aktivieren. Die Einstellung „Plugin aktivieren“ ist voreingestellt.
2. **Integration anlegen:** In der Administration unter Einstellungen → System → Integrationen eine Integration anlegen, z. B. mit dem Namen „komfortkasse“, den Administrator-Zugriff aktivieren und mit „Integration speichern“ sichern. Zugangs-ID und Sicherheitsschlüssel notieren.
3. **Zugangsdaten im Komfortkasse-Account:** Im Händlerbereich unter Einstellungen → Shops den Shop wählen, im Bereich „Einstellungen für API-Zugriff“ auf „Einstellungen bearbeiten“ klicken, Zugangs-ID und Sicherheitsschlüssel eintragen und „Einstellungen speichern“ wählen. Komfortkasse liest dann Zahlungsarten, Verkaufskanäle und Status aus dem Shop aus.
4. **Zahlungsarten und Status wählen:** Die genutzten Zahlungsarten (Vorkasse, Rechnung, Nachnahme) aktivieren und je Zahlungsart die Shopware-Zahlungsart (Zahlungsart-ID) sowie die Status für offene, teilweise bezahlte, bezahlte, stornierte und rückerstattete Bestellungen wählen. Bei mehreren Verkaufskanälen die gewünschten Verkaufskanäle wählen; stehen sie für verschiedene Shops, legen Sie je Verkaufskanal einen eigenen Shop in Komfortkasse an.
5. **Shop verbinden:** Im Komfortkasse-Account im Aktionsmenü ≡ die Aktion „Verbindung herstellen“ wählen.

Ausführliche Anleitung mit Screenshots: [Shopware (Version 6)](https://komfortkasse.freshdesk.com/support/solutions/articles/14000121818), vorher [Erste Schritte: Einrichtung und Verbindung zum Shop](https://komfortkasse.freshdesk.com/support/solutions/articles/14000114082).

### Zahlungsdetails in Shopware 6 anzeigen (optional)

Den Reiter „Komfortkasse“ mit den Zahlungen zeigt das Plugin, sobald Komfortkasse Zahlungsdetails an die Bestellung überträgt. Dafür aktivieren Sie im Komfortkasse-Account die Einstellung „Zahlungsdetails zum Shop übertragen“.

- Bei der jeweiligen Zahlungsart muss ein Zahlungsstatus hinterlegt sein, z. B. unter „Bestellstatus und Zahlungsstatus für bezahlte Bestellungen“. Steht dort durchgehend „nicht ändern“, schreibt Komfortkasse auch die Zahlungsdetails nicht.
- Die Integration braucht Änderungsrechte (update) auf `order_transaction`.
- Komfortkasse überträgt die Zahlungsdetails zusammen mit einem Status: bei Zahlungseingang (Teilzahlung oder vollständige Zahlung), Stornierung, Rückerstattung, Mahnung oder Inkasso. Solange zu einer Bestellung keine Zahlung eingegangen ist, greift Komfortkasse nur lesend auf den Shop zu; der Reiter fehlt dann.

## Häufige Fragen

### Was kostet das Komfortkasse-Plugin für Shopware 6?

Das Plugin ist kostenlos. Für Komfortkasse selbst fällt eine prozentuale Gebühr pro Zahlungseingang an, ohne Grundgebühr und ohne Einrichtungsgebühr. Die aktuellen Sätze stehen auf der [Preisseite](https://komfortkasse.eu/preise/). Neue Accounts können Komfortkasse kostenlos testen. Auch im Shopware Store ist das Plugin kostenlos.

### Ist das Komfortkasse-Plugin eine Zahlungsart für Shopware 6?

Nein. Das Komfortkasse-Plugin fügt im Checkout keine Zahlungsart hinzu. Es arbeitet mit den Zahlungsarten, die der Shopware-Shop bereits nutzt, zum Beispiel der Zahlungsart „Banküberweisung / Vorkasse“. Welche Zahlungsarten des Shops Komfortkasse für Vorkasse, Rechnung und Nachnahme berücksichtigt, wählen Sie im Komfortkasse-Account (Einstellung „Zahlungsart-ID“).

### Was passiert, wenn die Bestellnummer fehlt oder der Betrag abweicht?

Komfortkasse ordnet Zahlungen fehlertolerant zu. Die Zuordnung funktioniert auch, wenn die Bestellnummer im Verwendungszweck fehlt, der Name des Zahlers nicht zum Besteller passt oder der Betrag abweicht. Auch Teil- und Überzahlungen behandelt Komfortkasse.

### Was passiert, wenn ein Käufer nicht zahlt?

Komfortkasse sendet automatisch Zahlungserinnerungen an den Käufer. Bleibt die Zahlung aus, setzt Komfortkasse die Bestellung in Shopware auf den Bestell- und/oder Zahlungsstatus, den Sie dafür gewählt haben. Bei Vorkasse wird die Bestellung storniert; bei Rechnung und Nachnahme wird sie nicht storniert, sondern als überfällig markiert. Für die Mahnstufen und das Inkasso können Sie zusätzlich eigene Zahlungsstatus wählen; bei Nachnahme gibt es keine Mahnungen und kein Inkasso.

### Welche Banken unterstützt Komfortkasse?

Komfortkasse arbeitet mit Ihrem eigenen Bankkonto oder mit einem integrierten Bankkonto von Komfortkasse. Welche Banken sich anbinden lassen, zeigt die Liste der [unterstützten Banken](https://komfortkasse.eu/banken/).

### Wie greift Komfortkasse auf Bestellungen in Shopware 6 zu?

Komfortkasse liest die Bestellungen über die Admin-API von Shopware und setzt darüber auch den Bestell- und Zahlungsstatus. Dafür legen Sie in Shopware eine Integration an und tragen deren Zugangs-ID und Sicherheitsschlüssel im Komfortkasse-Account ein. Solange zu einer Bestellung keine Zahlung eingegangen ist, greift Komfortkasse nur lesend zu. Das Komfortkasse-Plugin selbst überträgt keine Bestelldaten und ändert keine Bestellungen; es meldet Komfortkasse nur, welche Bestellung neu ist oder sich geändert hat.

### Brauche ich das Plugin, wenn Komfortkasse über die Admin-API angebunden ist?

Das Plugin wird empfohlen, vor allem wenn Komfortkasse die Zahlungsinformationen an Ihre Kunden versendet. Dann muss jede neue Bestellung sofort bei Komfortkasse ankommen, und das übernimmt das Plugin. Ohne Sofortmeldung fragt Komfortkasse den Shop in kurzen Abständen nach neuen Bestellungen ab; das belastet den Shop und wird nicht empfohlen. Den Reiter „Komfortkasse“ und die Schaltflächen in der Bestellansicht gibt es nur mit dem Plugin.

### Warum fehlt der Reiter „Komfortkasse“ in einer Bestellung?

Der Reiter erscheint erst, wenn Komfortkasse Zahlungsdetails an die Bestellung übertragen hat. Das geschieht zusammen mit einem Status, z. B. beim Zahlungseingang, und nur, wenn im Komfortkasse-Account „Zahlungsdetails zum Shop übertragen“ aktiv ist, für die Zahlungsart ein Zahlungsstatus hinterlegt ist und die Integration `order_transaction` ändern darf. Vor dem ersten Zahlungseingang fehlt der Reiter; das ist kein Fehler. Die Schaltfläche „In Komfortkasse öffnen“ erscheint dagegen bei allen Bestellungen aus Verkaufskanälen, für die das Plugin aktiv ist.

### Müssen für das Komfortkasse-Plugin Dateien von Shopware geändert werden?

Nein. Das Komfortkasse-Plugin ist ein eigenes Shopware-6-Plugin (`LtcKomfortkasse6`). Neue und geänderte Bestellungen erkennt es über Shopware-Events, die Administration erweitert es um den Reiter und die Schaltflächen in der Bestellansicht, und die Admin-API um drei eigene Routen. Das Plugin legt eine eigene Tabelle an, `ltc_komfortkasse_refund_link_token`, für die Einmal-Token von „Rückerstattung erfassen“. Wird das Plugin deinstalliert, ohne die Daten zu behalten, entfernt es diese Tabelle und die von Komfortkasse geschriebenen Werte in seiner Konfiguration; die Zahlungsdetails im Zusatzfeld `komfortkasse` der Transaktionen bleiben erhalten.

### Gibt es Komfortkasse auch für andere Shopsysteme?

Ja. Komfortkasse gibt es unter anderem für Shopify, WooCommerce, PrestaShop, Gambio und xt:Commerce. Alle Systeme stehen in der [Übersicht der Shopsysteme](https://komfortkasse.eu/shopsysteme/), weitere Plugin-Repositories unter [github.com/ltckomfortkasse](https://github.com/ltckomfortkasse).

## Support

Fragen zur Einrichtung beantworten die [Hilfe-Seiten](https://komfortkasse.freshdesk.com/support/solutions/14000075022) und der [Komfortkasse-Support](https://komfortkasse.eu/kontakt/).

## English

**Komfortkasse plugin for Shopware 6.** Komfortkasse automatically matches incoming bank transfers to open orders in your shop and updates the order status as soon as the payment has arrived. It supports prepayment by bank transfer (Vorkasse), invoice and cash on delivery. Komfortkasse is a service of LTC Information Services GmbH for online merchants in Germany, Austria and Switzerland.

The plugin in this repository supports Shopware 6.7 or later. It does not add a payment method to the checkout; it works with the shop's existing payment methods. Komfortkasse reads orders and updates the order and payment status through the Shopware Admin API (an integration with access ID and security key); the plugin itself does not transfer order data or change orders. It notifies Komfortkasse instantly about new and changed orders (HTTPS only; order ID, sales channel domains and payment method IDs only) and adds a "Komfortkasse" tab with the payments to the order detail page in the administration, together with the buttons "Open in Komfortkasse" and "Create refund". The plugin is free of charge; Komfortkasse itself is a paid service ([pricing](https://komfortkasse.eu/preise/)).

Installation: install the plugin free of charge from the [Shopware Store](https://store.shopware.com/de/ltc7075454456583f/zahlungsabgleich-bankabgleich-vollautomatisch-fuer-vorkasse-rechnung-nachnahme.html), create an integration under Settings → System → Integrations, enter its access ID and security key in your Komfortkasse account and connect the shop there. More information: [Komfortkasse for Shopware](https://komfortkasse.eu/shopsysteme/shopware/) · [Installation guide (English)](https://komfortkasse.freshdesk.com/support/solutions/articles/14000152609)
