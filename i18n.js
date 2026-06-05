const languages = {
  tr: "Türkçe",
  en: "English",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  ru: "Русский",
  az: "Azərbaycanca"
};

const translations = {
  tr: {
    "global.apps": "Uygulamalar",
    "global.support": "Destek",
    "global.privacy": "Gizlilik",
    "global.contact": "İletişim",
    "global.language": "Dil",
    "global.privacyPolicy": "Gizlilik politikası",
    "global.supportPage": "Destek sayfası",
    "global.sendMail": "Mail gönder",
    "global.localNetwork": "Yerel ağ",
    "global.fieldTool": "Saha aracı",
    "product.title": "Modbus Explorer | HB Projects",
    "product.eyebrow": "Mobil saha aracı",
    "product.heroText": "Modbus Explorer, yerel ağdaki Modbus TCP cihazlarını tespit etmek, 502 portunu kontrol etmek ve cihaz kimliği bilgilerini okunabilir şekilde listelemek için geliştirilen iOS ve Android uygulamasıdır.",
    "product.supportCta": "Destek al",
    "product.featuresEyebrow": "Öne çıkanlar",
    "product.featuresTitle": "Saha ağlarında hızlı kontrol",
    "product.feature1Title": "Modbus TCP keşfi",
    "product.feature1Text": "Yerel ağ aralığında erişilebilir cihazları arar ve Modbus TCP port durumunu kontrol eder.",
    "product.feature2Title": "Cihaz kimliği",
    "product.feature2Text": "Destekleyen cihazlarda Modbus cihaz kimliği bilgilerini ve üretici bilgisini okunabilir hale getirir.",
    "product.feature3Title": "Raporlama",
    "product.feature3Text": "Saha kontrollerinde bulunan cihazları listelemek ve paylaşılabilir rapor çıktıları üretmek için kullanılır.",
    "product.feature4Title": "Yerel çalışma",
    "product.feature4Text": "Tarama işlemleri kullanıcının bağlı olduğu yerel ağda yapılır; uygulama hesap gerektirmez.",
    "product.platforms": "Platformlar",
    "product.storeLinks": "Mağaza bağlantıları",
    "product.storeText": "App Store ve Google Play bağlantıları yayınlandıktan sonra bu sayfaya eklenecek.",
    "product.contactTitle": "Modbus Explorer hakkında destek iste",
    "product.contactText": "Kurulum, yerel ağ izni, cihaz keşfi veya raporlama ile ilgili sorular için e-posta gönderebilirsin.",
    "support.titleTag": "Modbus Explorer Destek | HB Projects",
    "support.title": "Modbus Explorer destek",
    "support.heroText": "Yerel ağ taraması, cihaz bulunamaması, izinler ve raporlama konularında aşağıdaki başlıkları kontrol edebilir veya doğrudan destek isteyebilirsin.",
    "support.reviewApp": "Uygulamayı incele",
    "support.commonCases": "Sık karşılaşılan durumlar",
    "support.checklist": "Kontrol listesi",
    "support.case1Title": "Cihaz bulunamıyor",
    "support.case1Text": "Telefonun veya tabletin hedef cihazlarla aynı yerel ağda olduğundan emin ol. VPN, misafir Wi-Fi ağı veya izole ağ ayarları cihaz keşfini engelleyebilir.",
    "support.case2Title": "Yerel ağ izni",
    "support.case2Text": "iOS tarafında yerel ağ erişimi izni verilmelidir. İzin kapatıldıysa sistem ayarlarından Modbus Explorer için yerel ağ erişimini tekrar aç.",
    "support.case3Title": "502 portu kapalı görünüyor",
    "support.case3Text": "Modbus TCP cihazında 502 portunun açık olduğundan, güvenlik duvarı veya router kuralı tarafından engellenmediğinden emin ol.",
    "support.case4Title": "Cihaz kimliği okunmuyor",
    "support.case4Text": "Bazı cihazlar Modbus cihaz kimliği sorgularını desteklemeyebilir. Bu durumda cihaz erişilebilir olsa bile üretici veya model bilgisi alınamayabilir.",
    "support.case5Title": "Rapor paylaşımı",
    "support.case5Text": "Rapor veya dışa aktarım işlemlerinde paylaşım ekranı açılmıyorsa cihazın dosya paylaşım ve depolama izinlerini kontrol et.",
    "support.supportEmail": "Destek e-postası",
    "support.contactTitle": "Teknik destek için yaz",
    "support.contactText": "Mesajına cihaz modeli, işletim sistemi, ağ aralığı ve karşılaştığın ekranı eklersen daha hızlı yardımcı olabiliriz.",
    "privacy.titleTag": "Modbus Explorer Gizlilik Politikası | HB Projects",
    "privacy.heroText": "Bu politika, Modbus Explorer uygulamasının hangi teknik verileri işlediğini, bu verilerin nasıl kullanıldığını ve kullanıcıyla nasıl ilişkilendirildiğini açıklar.",
    "privacy.effectiveDate": "Yürürlük tarihi: 5 Haziran 2026",
    "privacy.summaryTitle": "Kısa özet",
    "privacy.summaryText": "Modbus Explorer hesap oluşturma gerektirmez. Uygulama, kullanıcının bağlı olduğu yerel ağda Modbus TCP cihazlarını bulmak için ağ taraması yapar. HB Projects sunucularına kişisel veri, cihaz listesi veya tarama sonucu göndermez.",
    "privacy.dataTitle": "İşlenen teknik veriler",
    "privacy.dataText": "Uygulama, cihaz keşfi sırasında yerel ağ IP adreslerini, 502 port durumunu, erişilebilir cihazların ağ bilgilerini ve destekleyen cihazlarda Modbus cihaz kimliği yanıtlarını işleyebilir. Bu bilgiler uygulama ekranında gösterilir ve kullanıcı tarafından dışa aktarılırsa rapora dahil edilebilir.",
    "privacy.useTitle": "Verilerin kullanımı",
    "privacy.useText": "Bu veriler yalnızca yerel ağdaki Modbus TCP cihazlarını tespit etmek, cihaz bilgilerini göstermek ve kullanıcının saha kontrolünü raporlayabilmesini sağlamak için kullanılır.",
    "privacy.shareTitle": "Veri paylaşımı ve aktarım",
    "privacy.shareText": "Modbus Explorer, tarama sonuçlarını HB Projects'e veya üçüncü taraf bir sunucuya otomatik olarak göndermez. Kullanıcı bir CSV, PDF veya benzeri raporu dışa aktarır ya da paylaşırsa, bu paylaşım kullanıcının kendi seçimiyle gerçekleşir.",
    "privacy.permissionsTitle": "İzinler",
    "privacy.permissionsText": "Uygulama, yerel ağ taraması yapabilmek için cihazın ağ bağlantısını kullanır. iOS tarafında yerel ağ erişimi izni istenebilir. Android tarafında ağ bağlantısı ve yerel ağ erişimi için gerekli sistem izinleri kullanılabilir.",
    "privacy.accountTitle": "Hesap ve çocuklara yönelik kullanım",
    "privacy.accountText": "Uygulama kullanıcı hesabı oluşturmaz, oturum açma sistemi içermez ve çocuklara yönelik olarak tasarlanmamıştır.",
    "privacy.storageTitle": "Veri saklama",
    "privacy.storageText": "Uygulama, tarama sonuçlarını HB Projects tarafından yönetilen uzak bir veritabanında saklamaz. Kullanıcının cihazında oluşturduğu dosyalar veya raporlar, kullanıcının cihaz ayarlarına ve kendi paylaşım tercihlerine bağlıdır.",
    "privacy.changesTitle": "Değişiklikler",
    "privacy.changesText": "Bu gizlilik politikası gerektiğinde güncellenebilir. Güncel sürüm bu sayfada yayınlanır.",
    "privacy.contactText": "Gizlilik politikası veya uygulama hakkında sorular için"
  },
  en: {
    "global.apps": "Apps",
    "global.support": "Support",
    "global.privacy": "Privacy",
    "global.contact": "Contact",
    "global.language": "Language",
    "global.privacyPolicy": "Privacy policy",
    "global.supportPage": "Support page",
    "global.sendMail": "Send email",
    "global.localNetwork": "Local network",
    "global.fieldTool": "Field tool",
    "product.title": "Modbus Explorer | HB Projects",
    "product.eyebrow": "Mobile field tool",
    "product.heroText": "Modbus Explorer is an iOS and Android app built to discover Modbus TCP devices on the local network, check port 502, and list device identity information in a readable format.",
    "product.supportCta": "Get support",
    "product.featuresEyebrow": "Highlights",
    "product.featuresTitle": "Fast checks on field networks",
    "product.feature1Title": "Modbus TCP discovery",
    "product.feature1Text": "Scans the local network range for reachable devices and checks the Modbus TCP port status.",
    "product.feature2Title": "Device identity",
    "product.feature2Text": "Makes Modbus device identity and vendor information readable on devices that support it.",
    "product.feature3Title": "Reporting",
    "product.feature3Text": "Used to list discovered devices during field checks and create shareable report outputs.",
    "product.feature4Title": "Local operation",
    "product.feature4Text": "Scanning is performed on the user's local network; the app does not require an account.",
    "product.platforms": "Platforms",
    "product.storeLinks": "Store links",
    "product.storeText": "App Store and Google Play links will be added to this page after publication.",
    "product.contactTitle": "Request support for Modbus Explorer",
    "product.contactText": "You can send an email for questions about setup, local network permission, device discovery, or reporting.",
    "support.titleTag": "Modbus Explorer Support | HB Projects",
    "support.title": "Modbus Explorer support",
    "support.heroText": "For local network scanning, missing devices, permissions, and reporting, review the topics below or contact support directly.",
    "support.reviewApp": "View the app",
    "support.commonCases": "Common cases",
    "support.checklist": "Checklist",
    "support.case1Title": "No devices found",
    "support.case1Text": "Make sure the phone or tablet is on the same local network as the target devices. VPNs, guest Wi-Fi, or isolated network settings may block discovery.",
    "support.case2Title": "Local network permission",
    "support.case2Text": "On iOS, local network access permission must be granted. If it was disabled, re-enable local network access for Modbus Explorer in system settings.",
    "support.case3Title": "Port 502 appears closed",
    "support.case3Text": "Make sure port 502 is open on the Modbus TCP device and is not blocked by a firewall or router rule.",
    "support.case4Title": "Device identity is not read",
    "support.case4Text": "Some devices may not support Modbus device identity queries. In that case, the device may be reachable but vendor or model information may not be available.",
    "support.case5Title": "Report sharing",
    "support.case5Text": "If the sharing screen does not open during report or export actions, check the device's file sharing and storage permissions.",
    "support.supportEmail": "Support email",
    "support.contactTitle": "Write for technical support",
    "support.contactText": "Including the device model, operating system, network range, and a screenshot of the issue helps us respond faster.",
    "privacy.titleTag": "Modbus Explorer Privacy Policy | HB Projects",
    "privacy.heroText": "This policy explains which technical data Modbus Explorer processes, how that data is used, and how it relates to the user.",
    "privacy.effectiveDate": "Effective date: June 5, 2026",
    "privacy.summaryTitle": "Short summary",
    "privacy.summaryText": "Modbus Explorer does not require account creation. The app scans the user's local network to find Modbus TCP devices. It does not send personal data, device lists, or scan results to HB Projects servers.",
    "privacy.dataTitle": "Technical data processed",
    "privacy.dataText": "During device discovery, the app may process local network IP addresses, port 502 status, reachable device network information, and Modbus device identity responses on supported devices. This information is shown in the app and may be included in exported reports if the user exports it.",
    "privacy.useTitle": "Use of data",
    "privacy.useText": "This data is used only to detect Modbus TCP devices on the local network, show device information, and help the user report field checks.",
    "privacy.shareTitle": "Data sharing and transfer",
    "privacy.shareText": "Modbus Explorer does not automatically send scan results to HB Projects or any third-party server. If the user exports or shares a CSV, PDF, or similar report, that sharing happens by the user's own choice.",
    "privacy.permissionsTitle": "Permissions",
    "privacy.permissionsText": "The app uses the device network connection to scan the local network. On iOS, local network permission may be requested. On Android, required system permissions for network and local network access may be used.",
    "privacy.accountTitle": "Accounts and children",
    "privacy.accountText": "The app does not create user accounts, does not include a login system, and is not designed for children.",
    "privacy.storageTitle": "Data retention",
    "privacy.storageText": "The app does not store scan results in a remote database managed by HB Projects. Files or reports created on the user's device depend on the user's device settings and sharing choices.",
    "privacy.changesTitle": "Changes",
    "privacy.changesText": "This privacy policy may be updated when needed. The current version is published on this page.",
    "privacy.contactText": "For questions about this privacy policy or the app, email"
  },
  de: {},
  es: {},
  it: {},
  ru: {},
  az: {}
};

Object.assign(translations.de, translations.en, {
  "global.apps": "Apps", "global.support": "Support", "global.privacy": "Datenschutz", "global.contact": "Kontakt", "global.language": "Sprache", "global.privacyPolicy": "Datenschutzerklärung", "global.supportPage": "Supportseite", "global.sendMail": "E-Mail senden", "global.localNetwork": "Lokales Netzwerk", "global.fieldTool": "Feldwerkzeug",
  "product.eyebrow": "Mobiles Feldwerkzeug", "product.heroText": "Modbus Explorer ist eine iOS- und Android-App, die Modbus-TCP-Geräte im lokalen Netzwerk erkennt, Port 502 prüft und Geräteidentitätsdaten lesbar auflistet.", "product.supportCta": "Support erhalten", "product.featuresEyebrow": "Highlights", "product.featuresTitle": "Schnelle Prüfung in Feldnetzwerken", "product.feature1Title": "Modbus-TCP-Erkennung", "product.feature1Text": "Sucht erreichbare Geräte im lokalen Netzwerkbereich und prüft den Status des Modbus-TCP-Ports.", "product.feature2Title": "Geräteidentität", "product.feature2Text": "Macht Modbus-Geräteidentität und Herstellerinformationen bei unterstützten Geräten lesbar.", "product.feature3Title": "Berichte", "product.feature3Text": "Hilft, gefundene Geräte bei Feldprüfungen aufzulisten und teilbare Berichte zu erstellen.", "product.feature4Title": "Lokaler Betrieb", "product.feature4Text": "Die Suche erfolgt im lokalen Netzwerk des Benutzers; die App benötigt kein Konto.", "product.platforms": "Plattformen", "product.storeLinks": "Store-Links", "product.storeText": "App-Store- und Google-Play-Links werden nach der Veröffentlichung auf dieser Seite ergänzt.", "product.contactTitle": "Support für Modbus Explorer anfordern", "product.contactText": "Bei Fragen zu Einrichtung, lokaler Netzwerkberechtigung, Geräteerkennung oder Berichten kannst du eine E-Mail senden.",
  "support.titleTag": "Modbus Explorer Support | HB Projects", "support.title": "Modbus Explorer Support", "support.heroText": "Bei lokaler Netzwerksuche, fehlenden Geräten, Berechtigungen und Berichten prüfe die folgenden Themen oder kontaktiere direkt den Support.", "support.reviewApp": "App ansehen", "support.commonCases": "Häufige Fälle", "support.checklist": "Checkliste", "support.case1Title": "Keine Geräte gefunden", "support.case1Text": "Stelle sicher, dass Telefon oder Tablet im selben lokalen Netzwerk wie die Zielgeräte ist. VPN, Gäste-WLAN oder isolierte Netzwerke können die Erkennung blockieren.", "support.case2Title": "Lokale Netzwerkberechtigung", "support.case2Text": "Unter iOS muss der Zugriff auf das lokale Netzwerk erlaubt sein. Wenn er deaktiviert wurde, aktiviere ihn in den Systemeinstellungen erneut für Modbus Explorer.", "support.case3Title": "Port 502 wirkt geschlossen", "support.case3Text": "Stelle sicher, dass Port 502 am Modbus-TCP-Gerät offen ist und nicht durch Firewall oder Router-Regeln blockiert wird.", "support.case4Title": "Geräteidentität wird nicht gelesen", "support.case4Text": "Einige Geräte unterstützen Modbus-Geräteidentitätsabfragen nicht. Dann kann das Gerät erreichbar sein, ohne Hersteller- oder Modellinformationen zu liefern.", "support.case5Title": "Bericht teilen", "support.case5Text": "Wenn beim Export oder Bericht die Teilen-Ansicht nicht erscheint, prüfe Datei- und Speicherberechtigungen des Geräts.", "support.supportEmail": "Support-E-Mail", "support.contactTitle": "Für technischen Support schreiben", "support.contactText": "Gerätemodell, Betriebssystem, Netzwerkbereich und ein Screenshot helfen bei einer schnelleren Antwort.",
  "privacy.titleTag": "Modbus Explorer Datenschutzerklärung | HB Projects", "privacy.heroText": "Diese Richtlinie erklärt, welche technischen Daten Modbus Explorer verarbeitet, wie sie verwendet werden und wie sie mit dem Benutzer zusammenhängen.", "privacy.effectiveDate": "Gültig ab: 5. Juni 2026", "privacy.summaryTitle": "Kurzfassung", "privacy.summaryText": "Modbus Explorer benötigt keine Kontoerstellung. Die App durchsucht das lokale Netzwerk des Benutzers nach Modbus-TCP-Geräten. Sie sendet keine personenbezogenen Daten, Gerätelisten oder Scanergebnisse an HB-Projects-Server.", "privacy.dataTitle": "Verarbeitete technische Daten", "privacy.dataText": "Während der Geräteerkennung kann die App lokale IP-Adressen, den Status von Port 502, Netzwerkdaten erreichbarer Geräte und Modbus-Geräteidentitätsantworten unterstützter Geräte verarbeiten. Diese Informationen werden in der App angezeigt und können in exportierten Berichten enthalten sein.", "privacy.useTitle": "Nutzung der Daten", "privacy.useText": "Diese Daten werden nur genutzt, um Modbus-TCP-Geräte im lokalen Netzwerk zu erkennen, Geräteinformationen anzuzeigen und Feldprüfungen zu dokumentieren.", "privacy.shareTitle": "Datenweitergabe und Übertragung", "privacy.shareText": "Modbus Explorer sendet Scanergebnisse nicht automatisch an HB Projects oder Server Dritter. Wenn der Benutzer einen CSV-, PDF- oder ähnlichen Bericht exportiert oder teilt, geschieht dies durch seine eigene Auswahl.", "privacy.permissionsTitle": "Berechtigungen", "privacy.permissionsText": "Die App nutzt die Netzwerkverbindung des Geräts zur lokalen Netzwerksuche. Unter iOS kann eine lokale Netzwerkberechtigung angefordert werden. Unter Android können erforderliche Systemberechtigungen für Netzwerkzugriff genutzt werden.", "privacy.accountTitle": "Konten und Kinder", "privacy.accountText": "Die App erstellt keine Benutzerkonten, enthält kein Login-System und ist nicht für Kinder konzipiert.", "privacy.storageTitle": "Datenspeicherung", "privacy.storageText": "Die App speichert Scanergebnisse nicht in einer von HB Projects verwalteten entfernten Datenbank. Dateien oder Berichte auf dem Gerät hängen von Geräteeinstellungen und Freigabeentscheidungen des Benutzers ab.", "privacy.changesTitle": "Änderungen", "privacy.changesText": "Diese Datenschutzerklärung kann bei Bedarf aktualisiert werden. Die aktuelle Version wird auf dieser Seite veröffentlicht.", "privacy.contactText": "Bei Fragen zu dieser Datenschutzerklärung oder zur App schreibe an"
});

Object.assign(translations.es, translations.en, {
  "global.apps": "Aplicaciones", "global.support": "Soporte", "global.privacy": "Privacidad", "global.contact": "Contacto", "global.language": "Idioma", "global.privacyPolicy": "Política de privacidad", "global.supportPage": "Página de soporte", "global.sendMail": "Enviar correo", "global.localNetwork": "Red local", "global.fieldTool": "Herramienta de campo",
  "product.eyebrow": "Herramienta móvil de campo", "product.heroText": "Modbus Explorer es una app para iOS y Android creada para detectar dispositivos Modbus TCP en la red local, comprobar el puerto 502 y listar la información de identidad del dispositivo en un formato legible.", "product.supportCta": "Obtener soporte", "product.featuresEyebrow": "Destacados", "product.featuresTitle": "Comprobación rápida en redes de campo", "product.feature1Title": "Descubrimiento Modbus TCP", "product.feature1Text": "Escanea el rango de la red local para encontrar dispositivos accesibles y comprobar el estado del puerto Modbus TCP.", "product.feature2Title": "Identidad del dispositivo", "product.feature2Text": "Muestra de forma legible la identidad Modbus y la información del fabricante en dispositivos compatibles.", "product.feature3Title": "Informes", "product.feature3Text": "Permite listar dispositivos encontrados durante comprobaciones de campo y crear informes compartibles.", "product.feature4Title": "Funcionamiento local", "product.feature4Text": "El escaneo se realiza en la red local del usuario; la app no requiere cuenta.", "product.platforms": "Plataformas", "product.storeLinks": "Enlaces de tiendas", "product.storeText": "Los enlaces de App Store y Google Play se añadirán a esta página tras la publicación.", "product.contactTitle": "Solicitar soporte para Modbus Explorer", "product.contactText": "Puedes enviar un correo para preguntas sobre instalación, permiso de red local, descubrimiento de dispositivos o informes.",
  "support.titleTag": "Soporte de Modbus Explorer | HB Projects", "support.title": "Soporte de Modbus Explorer", "support.heroText": "Para escaneo de red local, dispositivos no encontrados, permisos e informes, revisa los temas siguientes o contacta directamente con soporte.", "support.reviewApp": "Ver la app", "support.commonCases": "Casos comunes", "support.checklist": "Lista de comprobación", "support.case1Title": "No se encuentran dispositivos", "support.case1Text": "Asegúrate de que el teléfono o la tableta estén en la misma red local que los dispositivos objetivo. VPN, Wi-Fi de invitados o redes aisladas pueden bloquear el descubrimiento.", "support.case2Title": "Permiso de red local", "support.case2Text": "En iOS debe concederse el permiso de acceso a la red local. Si se desactivó, vuelve a activarlo para Modbus Explorer en los ajustes del sistema.", "support.case3Title": "El puerto 502 aparece cerrado", "support.case3Text": "Asegúrate de que el puerto 502 esté abierto en el dispositivo Modbus TCP y no esté bloqueado por firewall o reglas del router.", "support.case4Title": "No se lee la identidad del dispositivo", "support.case4Text": "Algunos dispositivos pueden no admitir consultas de identidad Modbus. En ese caso, el dispositivo puede estar accesible pero sin información de fabricante o modelo.", "support.case5Title": "Compartir informes", "support.case5Text": "Si no se abre la pantalla de compartir durante informes o exportaciones, revisa los permisos de archivos y almacenamiento del dispositivo.", "support.supportEmail": "Correo de soporte", "support.contactTitle": "Escribe para soporte técnico", "support.contactText": "Incluir modelo del dispositivo, sistema operativo, rango de red y una captura del problema ayuda a responder más rápido.",
  "privacy.titleTag": "Política de privacidad de Modbus Explorer | HB Projects", "privacy.heroText": "Esta política explica qué datos técnicos procesa Modbus Explorer, cómo se usan y cómo se relacionan con el usuario.", "privacy.effectiveDate": "Fecha de entrada en vigor: 5 de junio de 2026", "privacy.summaryTitle": "Resumen breve", "privacy.summaryText": "Modbus Explorer no requiere crear una cuenta. La app escanea la red local del usuario para encontrar dispositivos Modbus TCP. No envía datos personales, listas de dispositivos ni resultados de escaneo a servidores de HB Projects.", "privacy.dataTitle": "Datos técnicos procesados", "privacy.dataText": "Durante el descubrimiento de dispositivos, la app puede procesar direcciones IP locales, estado del puerto 502, información de red de dispositivos accesibles y respuestas de identidad Modbus en dispositivos compatibles. Esta información se muestra en la app y puede incluirse en informes exportados por el usuario.", "privacy.useTitle": "Uso de los datos", "privacy.useText": "Estos datos se usan solo para detectar dispositivos Modbus TCP en la red local, mostrar información del dispositivo y ayudar al usuario a documentar comprobaciones de campo.", "privacy.shareTitle": "Compartición y transferencia de datos", "privacy.shareText": "Modbus Explorer no envía automáticamente resultados de escaneo a HB Projects ni a servidores de terceros. Si el usuario exporta o comparte un informe CSV, PDF o similar, lo hace por su propia elección.", "privacy.permissionsTitle": "Permisos", "privacy.permissionsText": "La app usa la conexión de red del dispositivo para escanear la red local. En iOS puede solicitarse permiso de red local. En Android pueden usarse permisos del sistema necesarios para acceso de red.", "privacy.accountTitle": "Cuentas y niños", "privacy.accountText": "La app no crea cuentas de usuario, no incluye inicio de sesión y no está diseñada para niños.", "privacy.storageTitle": "Conservación de datos", "privacy.storageText": "La app no almacena resultados de escaneo en una base de datos remota gestionada por HB Projects. Los archivos o informes creados en el dispositivo dependen de los ajustes y decisiones de compartición del usuario.", "privacy.changesTitle": "Cambios", "privacy.changesText": "Esta política de privacidad puede actualizarse cuando sea necesario. La versión actual se publica en esta página.", "privacy.contactText": "Para preguntas sobre esta política de privacidad o la app, escribe a"
});

Object.assign(translations.it, translations.en, {
  "global.apps": "Applicazioni", "global.support": "Supporto", "global.privacy": "Privacy", "global.contact": "Contatto", "global.language": "Lingua", "global.privacyPolicy": "Informativa privacy", "global.supportPage": "Pagina supporto", "global.sendMail": "Invia email", "global.localNetwork": "Rete locale", "global.fieldTool": "Strumento di campo",
  "product.eyebrow": "Strumento mobile di campo", "product.heroText": "Modbus Explorer è un'app iOS e Android sviluppata per rilevare dispositivi Modbus TCP nella rete locale, controllare la porta 502 e mostrare le informazioni di identità del dispositivo in modo leggibile.", "product.supportCta": "Richiedi supporto", "product.featuresEyebrow": "In evidenza", "product.featuresTitle": "Controlli rapidi sulle reti di campo", "product.feature1Title": "Rilevamento Modbus TCP", "product.feature1Text": "Scansiona l'intervallo della rete locale per trovare dispositivi raggiungibili e controllare lo stato della porta Modbus TCP.", "product.feature2Title": "Identità dispositivo", "product.feature2Text": "Rende leggibili identità Modbus e informazioni del produttore sui dispositivi supportati.", "product.feature3Title": "Report", "product.feature3Text": "Aiuta a elencare i dispositivi trovati durante i controlli di campo e a creare report condivisibili.", "product.feature4Title": "Funzionamento locale", "product.feature4Text": "La scansione viene eseguita sulla rete locale dell'utente; l'app non richiede un account.", "product.platforms": "Piattaforme", "product.storeLinks": "Link agli store", "product.storeText": "I link App Store e Google Play saranno aggiunti a questa pagina dopo la pubblicazione.", "product.contactTitle": "Richiedi supporto per Modbus Explorer", "product.contactText": "Puoi inviare un'email per domande su configurazione, permesso di rete locale, rilevamento dispositivi o report.",
  "support.titleTag": "Supporto Modbus Explorer | HB Projects", "support.title": "Supporto Modbus Explorer", "support.heroText": "Per scansione della rete locale, dispositivi non trovati, permessi e report, consulta gli argomenti qui sotto o contatta direttamente il supporto.", "support.reviewApp": "Vedi l'app", "support.commonCases": "Casi comuni", "support.checklist": "Checklist", "support.case1Title": "Nessun dispositivo trovato", "support.case1Text": "Assicurati che telefono o tablet siano nella stessa rete locale dei dispositivi target. VPN, Wi-Fi ospite o reti isolate possono bloccare il rilevamento.", "support.case2Title": "Permesso rete locale", "support.case2Text": "Su iOS deve essere concesso l'accesso alla rete locale. Se disattivato, riattivalo per Modbus Explorer nelle impostazioni di sistema.", "support.case3Title": "La porta 502 sembra chiusa", "support.case3Text": "Assicurati che la porta 502 sia aperta sul dispositivo Modbus TCP e non sia bloccata da firewall o regole del router.", "support.case4Title": "Identità dispositivo non letta", "support.case4Text": "Alcuni dispositivi potrebbero non supportare le query di identità Modbus. In quel caso il dispositivo può essere raggiungibile senza mostrare produttore o modello.", "support.case5Title": "Condivisione report", "support.case5Text": "Se la schermata di condivisione non si apre durante report o esportazioni, controlla i permessi file e archiviazione del dispositivo.", "support.supportEmail": "Email supporto", "support.contactTitle": "Scrivi per supporto tecnico", "support.contactText": "Includere modello del dispositivo, sistema operativo, intervallo di rete e uno screenshot aiuta a rispondere più rapidamente.",
  "privacy.titleTag": "Informativa privacy Modbus Explorer | HB Projects", "privacy.heroText": "Questa informativa spiega quali dati tecnici Modbus Explorer elabora, come vengono usati e come si collegano all'utente.", "privacy.effectiveDate": "Data di entrata in vigore: 5 giugno 2026", "privacy.summaryTitle": "Sintesi", "privacy.summaryText": "Modbus Explorer non richiede la creazione di un account. L'app scansiona la rete locale dell'utente per trovare dispositivi Modbus TCP. Non invia dati personali, liste di dispositivi o risultati di scansione ai server HB Projects.", "privacy.dataTitle": "Dati tecnici elaborati", "privacy.dataText": "Durante il rilevamento, l'app può elaborare indirizzi IP locali, stato della porta 502, informazioni di rete dei dispositivi raggiungibili e risposte di identità Modbus dei dispositivi supportati. Queste informazioni sono mostrate nell'app e possono essere incluse nei report esportati dall'utente.", "privacy.useTitle": "Uso dei dati", "privacy.useText": "Questi dati sono usati solo per rilevare dispositivi Modbus TCP nella rete locale, mostrare informazioni del dispositivo e aiutare l'utente a documentare controlli di campo.", "privacy.shareTitle": "Condivisione e trasferimento dati", "privacy.shareText": "Modbus Explorer non invia automaticamente risultati di scansione a HB Projects o server di terzi. Se l'utente esporta o condivide un report CSV, PDF o simile, la condivisione avviene per sua scelta.", "privacy.permissionsTitle": "Permessi", "privacy.permissionsText": "L'app usa la connessione di rete del dispositivo per scansionare la rete locale. Su iOS può essere richiesto il permesso di rete locale. Su Android possono essere usati i permessi di sistema necessari per l'accesso alla rete.", "privacy.accountTitle": "Account e minori", "privacy.accountText": "L'app non crea account utente, non include login e non è progettata per bambini.", "privacy.storageTitle": "Conservazione dei dati", "privacy.storageText": "L'app non salva risultati di scansione in un database remoto gestito da HB Projects. File o report creati sul dispositivo dipendono dalle impostazioni e dalle scelte di condivisione dell'utente.", "privacy.changesTitle": "Modifiche", "privacy.changesText": "Questa informativa privacy può essere aggiornata quando necessario. La versione corrente è pubblicata su questa pagina.", "privacy.contactText": "Per domande su questa informativa privacy o sull'app, scrivi a"
});

Object.assign(translations.ru, translations.en, {
  "global.apps": "Приложения", "global.support": "Поддержка", "global.privacy": "Конфиденциальность", "global.contact": "Контакты", "global.language": "Язык", "global.privacyPolicy": "Политика конфиденциальности", "global.supportPage": "Страница поддержки", "global.sendMail": "Отправить email", "global.localNetwork": "Локальная сеть", "global.fieldTool": "Полевой инструмент",
  "product.eyebrow": "Мобильный полевой инструмент", "product.heroText": "Modbus Explorer — приложение для iOS и Android, созданное для поиска устройств Modbus TCP в локальной сети, проверки порта 502 и отображения идентификационных данных устройства в удобном виде.", "product.supportCta": "Получить поддержку", "product.featuresEyebrow": "Ключевые возможности", "product.featuresTitle": "Быстрая проверка полевых сетей", "product.feature1Title": "Поиск Modbus TCP", "product.feature1Text": "Сканирует диапазон локальной сети, ищет доступные устройства и проверяет состояние порта Modbus TCP.", "product.feature2Title": "Идентификация устройства", "product.feature2Text": "Показывает идентификацию Modbus и данные производителя для поддерживаемых устройств.", "product.feature3Title": "Отчеты", "product.feature3Text": "Помогает перечислять найденные устройства при полевых проверках и создавать отчеты для отправки.", "product.feature4Title": "Локальная работа", "product.feature4Text": "Сканирование выполняется в локальной сети пользователя; учетная запись не требуется.", "product.platforms": "Платформы", "product.storeLinks": "Ссылки магазинов", "product.storeText": "Ссылки App Store и Google Play будут добавлены на эту страницу после публикации.", "product.contactTitle": "Запросить поддержку Modbus Explorer", "product.contactText": "Вы можете отправить email по вопросам настройки, разрешения локальной сети, поиска устройств или отчетов.",
  "support.titleTag": "Поддержка Modbus Explorer | HB Projects", "support.title": "Поддержка Modbus Explorer", "support.heroText": "По вопросам сканирования локальной сети, отсутствующих устройств, разрешений и отчетов проверьте разделы ниже или свяжитесь с поддержкой напрямую.", "support.reviewApp": "Посмотреть приложение", "support.commonCases": "Частые случаи", "support.checklist": "Контрольный список", "support.case1Title": "Устройства не найдены", "support.case1Text": "Убедитесь, что телефон или планшет находится в той же локальной сети, что и целевые устройства. VPN, гостевой Wi-Fi или изолированная сеть могут блокировать поиск.", "support.case2Title": "Разрешение локальной сети", "support.case2Text": "На iOS необходимо разрешить доступ к локальной сети. Если он отключен, включите его для Modbus Explorer в системных настройках.", "support.case3Title": "Порт 502 выглядит закрытым", "support.case3Text": "Убедитесь, что порт 502 открыт на устройстве Modbus TCP и не заблокирован firewall или правилом маршрутизатора.", "support.case4Title": "Идентификация устройства не читается", "support.case4Text": "Некоторые устройства могут не поддерживать запросы идентификации Modbus. В этом случае устройство может быть доступно, но данные производителя или модели могут отсутствовать.", "support.case5Title": "Отправка отчета", "support.case5Text": "Если экран отправки не открывается при экспорте или отчете, проверьте разрешения файлов и хранилища устройства.", "support.supportEmail": "Email поддержки", "support.contactTitle": "Напишите для технической поддержки", "support.contactText": "Модель устройства, операционная система, диапазон сети и скриншот проблемы помогут ответить быстрее.",
  "privacy.titleTag": "Политика конфиденциальности Modbus Explorer | HB Projects", "privacy.heroText": "Эта политика объясняет, какие технические данные обрабатывает Modbus Explorer, как они используются и как связаны с пользователем.", "privacy.effectiveDate": "Дата вступления в силу: 5 июня 2026 г.", "privacy.summaryTitle": "Краткое резюме", "privacy.summaryText": "Modbus Explorer не требует создания учетной записи. Приложение сканирует локальную сеть пользователя для поиска устройств Modbus TCP. Оно не отправляет персональные данные, списки устройств или результаты сканирования на серверы HB Projects.", "privacy.dataTitle": "Обрабатываемые технические данные", "privacy.dataText": "Во время поиска устройств приложение может обрабатывать локальные IP-адреса, состояние порта 502, сетевую информацию доступных устройств и ответы идентификации Modbus на поддерживаемых устройствах. Эта информация отображается в приложении и может включаться в экспортируемые отчеты.", "privacy.useTitle": "Использование данных", "privacy.useText": "Эти данные используются только для обнаружения устройств Modbus TCP в локальной сети, отображения информации об устройствах и помощи пользователю в оформлении полевых проверок.", "privacy.shareTitle": "Передача и обмен данными", "privacy.shareText": "Modbus Explorer не отправляет результаты сканирования автоматически в HB Projects или на сторонние серверы. Если пользователь экспортирует или отправляет CSV, PDF или похожий отчет, это происходит по его собственному выбору.", "privacy.permissionsTitle": "Разрешения", "privacy.permissionsText": "Приложение использует сетевое подключение устройства для сканирования локальной сети. На iOS может запрашиваться разрешение локальной сети. На Android могут использоваться необходимые системные разрешения для доступа к сети.", "privacy.accountTitle": "Учетные записи и дети", "privacy.accountText": "Приложение не создает учетные записи пользователей, не содержит системы входа и не предназначено для детей.", "privacy.storageTitle": "Хранение данных", "privacy.storageText": "Приложение не хранит результаты сканирования в удаленной базе данных HB Projects. Файлы или отчеты, созданные на устройстве пользователя, зависят от настроек устройства и решений пользователя об отправке.", "privacy.changesTitle": "Изменения", "privacy.changesText": "Эта политика конфиденциальности может обновляться при необходимости. Текущая версия публикуется на этой странице.", "privacy.contactText": "По вопросам этой политики конфиденциальности или приложения пишите на"
});

Object.assign(translations.az, translations.en, {
  "global.apps": "Tətbiqlər", "global.support": "Dəstək", "global.privacy": "Məxfilik", "global.contact": "Əlaqə", "global.language": "Dil", "global.privacyPolicy": "Məxfilik siyasəti", "global.supportPage": "Dəstək səhifəsi", "global.sendMail": "E-poçt göndər", "global.localNetwork": "Lokal şəbəkə", "global.fieldTool": "Sahə aləti",
  "product.eyebrow": "Mobil sahə aləti", "product.heroText": "Modbus Explorer lokal şəbəkədə Modbus TCP cihazlarını tapmaq, 502 portunu yoxlamaq və cihaz kimliyi məlumatlarını oxunaqlı formada göstərmək üçün hazırlanmış iOS və Android tətbiqidir.", "product.supportCta": "Dəstək al", "product.featuresEyebrow": "Əsas xüsusiyyətlər", "product.featuresTitle": "Sahə şəbəkələrində sürətli yoxlama", "product.feature1Title": "Modbus TCP aşkarlanması", "product.feature1Text": "Lokal şəbəkə aralığında əlçatan cihazları axtarır və Modbus TCP port vəziyyətini yoxlayır.", "product.feature2Title": "Cihaz kimliyi", "product.feature2Text": "Dəstəklənən cihazlarda Modbus cihaz kimliyi və istehsalçı məlumatlarını oxunaqlı edir.", "product.feature3Title": "Hesabat", "product.feature3Text": "Sahə yoxlamalarında tapılan cihazları siyahılamaq və paylaşılabilən hesabatlar yaratmaq üçün istifadə olunur.", "product.feature4Title": "Lokal işləmə", "product.feature4Text": "Tarama istifadəçinin qoşulduğu lokal şəbəkədə aparılır; tətbiq hesab tələb etmir.", "product.platforms": "Platformalar", "product.storeLinks": "Mağaza linkləri", "product.storeText": "App Store və Google Play linkləri yayımlandıqdan sonra bu səhifəyə əlavə olunacaq.", "product.contactTitle": "Modbus Explorer üçün dəstək istə", "product.contactText": "Quraşdırma, lokal şəbəkə icazəsi, cihaz aşkarlanması və ya hesabatla bağlı suallar üçün e-poçt göndərə bilərsən.",
  "support.titleTag": "Modbus Explorer Dəstək | HB Projects", "support.title": "Modbus Explorer dəstək", "support.heroText": "Lokal şəbəkə taraması, cihazların tapılmaması, icazələr və hesabatlarla bağlı aşağıdakı başlıqları yoxlaya və ya birbaşa dəstək istəyə bilərsən.", "support.reviewApp": "Tətbiqi incələ", "support.commonCases": "Tez-tez rast gəlinən hallar", "support.checklist": "Yoxlama siyahısı", "support.case1Title": "Cihaz tapılmır", "support.case1Text": "Telefon və ya planşetin hədəf cihazlarla eyni lokal şəbəkədə olduğundan əmin ol. VPN, qonaq Wi-Fi və ya izolyasiya edilmiş şəbəkə ayarları aşkarlanmanı əngəlləyə bilər.", "support.case2Title": "Lokal şəbəkə icazəsi", "support.case2Text": "iOS-da lokal şəbəkəyə giriş icazəsi verilməlidir. İcazə söndürülübsə, sistem ayarlarından Modbus Explorer üçün yenidən aç.", "support.case3Title": "502 portu bağlı görünür", "support.case3Text": "Modbus TCP cihazında 502 portunun açıq olduğundan və firewall və ya router qaydası ilə bloklanmadığından əmin ol.", "support.case4Title": "Cihaz kimliyi oxunmur", "support.case4Text": "Bəzi cihazlar Modbus cihaz kimliyi sorğularını dəstəkləməyə bilər. Bu halda cihaz əlçatan olsa da, istehsalçı və ya model məlumatı alınmaya bilər.", "support.case5Title": "Hesabat paylaşımı", "support.case5Text": "Hesabat və ya ixrac zamanı paylaşım ekranı açılmırsa, cihazın fayl paylaşımı və saxlama icazələrini yoxla.", "support.supportEmail": "Dəstək e-poçtu", "support.contactTitle": "Texniki dəstək üçün yaz", "support.contactText": "Mesaja cihaz modeli, əməliyyat sistemi, şəbəkə aralığı və qarşılaşdığın ekranı əlavə etsən, daha sürətli kömək edə bilərik.",
  "privacy.titleTag": "Modbus Explorer Məxfilik Siyasəti | HB Projects", "privacy.heroText": "Bu siyasət Modbus Explorer tətbiqinin hansı texniki məlumatları emal etdiyini, bu məlumatların necə istifadə edildiyini və istifadəçi ilə necə əlaqələndiyini izah edir.", "privacy.effectiveDate": "Qüvvəyə minmə tarixi: 5 iyun 2026", "privacy.summaryTitle": "Qısa xülasə", "privacy.summaryText": "Modbus Explorer hesab yaratmağı tələb etmir. Tətbiq istifadəçinin lokal şəbəkəsində Modbus TCP cihazlarını tapmaq üçün tarama aparır. Şəxsi məlumat, cihaz siyahısı və ya tarama nəticələrini HB Projects serverlərinə göndərmir.", "privacy.dataTitle": "Emal olunan texniki məlumatlar", "privacy.dataText": "Cihaz aşkarlanması zamanı tətbiq lokal IP ünvanlarını, 502 port vəziyyətini, əlçatan cihazların şəbəkə məlumatlarını və dəstəklənən cihazlarda Modbus cihaz kimliyi cavablarını emal edə bilər. Bu məlumatlar tətbiqdə göstərilir və istifadəçi ixrac edərsə hesabatlara daxil edilə bilər.", "privacy.useTitle": "Məlumatların istifadəsi", "privacy.useText": "Bu məlumatlar yalnız lokal şəbəkədə Modbus TCP cihazlarını müəyyən etmək, cihaz məlumatlarını göstərmək və istifadəçinin sahə yoxlamasını hesabatlaşdırmasına kömək etmək üçün istifadə olunur.", "privacy.shareTitle": "Məlumat paylaşımı və ötürülməsi", "privacy.shareText": "Modbus Explorer tarama nəticələrini avtomatik olaraq HB Projects-ə və ya üçüncü tərəf serverlərinə göndərmir. İstifadəçi CSV, PDF və ya oxşar hesabatı ixrac və ya paylaşarsa, bu paylaşım istifadəçinin öz seçimi ilə baş verir.", "privacy.permissionsTitle": "İcazələr", "privacy.permissionsText": "Tətbiq lokal şəbəkəni taramaq üçün cihazın şəbəkə bağlantısından istifadə edir. iOS-da lokal şəbəkə icazəsi istənilə bilər. Android-də şəbəkə və lokal şəbəkə girişi üçün lazımi sistem icazələri istifadə oluna bilər.", "privacy.accountTitle": "Hesablar və uşaqlar", "privacy.accountText": "Tətbiq istifadəçi hesabı yaratmır, giriş sistemi ehtiva etmir və uşaqlar üçün nəzərdə tutulmayıb.", "privacy.storageTitle": "Məlumatların saxlanması", "privacy.storageText": "Tətbiq tarama nəticələrini HB Projects tərəfindən idarə olunan uzaq verilənlər bazasında saxlamır. İstifadəçinin cihazında yaradılan fayl və hesabatlar cihaz ayarlarına və paylaşım seçimlərinə bağlıdır.", "privacy.changesTitle": "Dəyişikliklər", "privacy.changesText": "Bu məxfilik siyasəti lazım olduqda yenilənə bilər. Aktual versiya bu səhifədə yayımlanır.", "privacy.contactText": "Bu məxfilik siyasəti və ya tətbiq haqqında suallar üçün yaz"
});

function getLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("lang");
  if (requested && translations[requested]) {
    return requested;
  }
  const saved = window.localStorage.getItem("hbprojects-language");
  return translations[saved] ? saved : "tr";
}

function localizeLinks(language) {
  document.querySelectorAll('a[href^="/apps/"], a[href^="/support/"], a[href^="/legal/"]').forEach((link) => {
    const url = new URL(link.getAttribute("href"), window.location.origin);
    url.searchParams.set("lang", language);
    link.href = `${url.pathname}${url.search}`;
  });
}

function applyLanguage(language) {
  const dictionary = translations[language] || translations.tr;
  const page = document.documentElement.dataset.page;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });
  const titleKey = `${page}.titleTag`;
  const productTitleKey = `${page}.title`;
  if (dictionary[titleKey]) {
    document.title = dictionary[titleKey];
  } else if (dictionary[productTitleKey]) {
    document.title = dictionary[productTitleKey];
  }
  localizeLinks(language);
}

const selector = document.querySelector("#language-select");
if (selector) {
  const language = getLanguage();
  selector.value = language;
  applyLanguage(language);
  selector.addEventListener("change", (event) => {
    const nextLanguage = event.target.value;
    window.localStorage.setItem("hbprojects-language", nextLanguage);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState({}, "", url);
    applyLanguage(nextLanguage);
  });
}

