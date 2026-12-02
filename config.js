/**
 * Central configuration for the OfficialMelock GitHub Pages website.
 * Live accounts: https://github.com/OfficialMelock & https://ko-fi.com/officialmelock
 */
window.SITE_CONFIG = {
  brandName: "OfficialMelock",
  githubUser: "OfficialMelock",
  kofiHandle: "officialmelock",
  year: 2026,
  apps: [
    {
      id: "pdf-manager",
      repo: "PDF-Manager-Studio",
      name: "PDF Manager Studio",
      version: "2.1.0",
      platform: "windows",
      featured: true,
      license: "GNU AGPL-3.0",
      icon: "assets/icons/pdf-manager.png",
      packageType: "Windows 10/11 (x64) · Setup & Portable .exe",
      screenshots: [
        {
          src: "assets/screenshots/pdf-manager/demo.gif",
          captionDe: "Live-Walkthrough · Viewer, Editor, Konverter, OCR & Sicherheit",
          captionEn: "Interactive walkthrough · Viewer, Editor, Convert, OCR & Security"
        },
        {
          src: "assets/screenshots/pdf-manager/01-viewer-editor.png",
          captionDe: "PDF-Viewer & Inline-Editor mit Seiten-Thumbnails",
          captionEn: "PDF Viewer & inline editor with page thumbnails"
        },
        {
          src: "assets/screenshots/pdf-manager/02-security-tools.png",
          captionDe: "Echtes Schwärzen (Redaction) & AES-256 Passwortschutz",
          captionEn: "Permanent redaction & AES-256 encryption"
        }
      ],
      de: {
        badge: "Top-Hit · Windows",
        tagline: "All-in-One Offline PDF-Suite für Windows 11",
        summary:
          "Anzeigen, bearbeiten, konvertieren, zusammenführen, komprimieren, Windows-11-OCR, signieren & vergleichen — 100 % lokal ohne Cloud-Upload.",
        features: [
          "Viewer, Editor, Annotieren & gespeicherte Signaturen",
          "Native Windows-11-OCR & direkter Dokumenten-Scanner",
          "Konvertieren (Office & Bilder/HEIF) und Komprimieren",
          "Schwärzen (Redaction), Passwortschutz, Vergleich & Metadaten",
          "Als Setup-Installer oder USB-portable Einzeldatei (DE / EN)",
          "Kein Abo, kein Tracking, keine Online-Uploads"
        ]
      },
      en: {
        badge: "Top Pick · Windows",
        tagline: "All-in-One Offline PDF Studio for Windows 11",
        summary:
          "View, edit, convert, merge, compress, run native Windows 11 OCR, sign & compare PDFs — 100% locally with zero cloud uploads.",
        features: [
          "Fast viewer, inline editor, annotations & saved signatures",
          "Native Windows 11 OCR & integrated document scanner",
          "Office & image/HEIF conversion plus smart compression",
          "Redaction, encryption, visual PDF diff & metadata cleaner",
          "Available as Windows Setup Wizard or USB-portable build (EN / DE)",
          "Zero subscriptions, zero tracking, zero file uploads"
        ]
      }
    },
    {
      id: "workpilot",
      repo: "WorkPilot",
      name: "WorkPilot",
      version: "1.1.0",
      platform: "windows",
      featured: true,
      license: "GNU GPL-3.0",
      icon: "assets/icons/workpilot.png",
      fullBleedIcon: true,
      packageType: "Windows 10/11 (x64) · Portable .exe (Electron + SQLite)",
      screenshots: [
        {
          src: "assets/screenshots/workpilot/demo.gif",
          captionDe: "Live-Walkthrough · Tages-Cockpit, Kanban, Protokolle, Finanzen & Kalender",
          captionEn: "Interactive walkthrough · Cockpit, Kanban, Minutes, Finances & Calendar"
        },
        {
          src: "assets/screenshots/workpilot/01-dashboard.png",
          captionDe: "Executive Tages-Cockpit mit Fokus-Aufgaben & Finanz-Puls",
          captionEn: "Executive daily cockpit with focus tasks & finance pulse"
        },
        {
          src: "assets/screenshots/workpilot/02-finances-cashflow.png",
          captionDe: "Finanz-Zentrale mit Cashflow, Fixkosten & USt-Vorschau",
          captionEn: "Finance hub with cashflow charts, recurring costs & VAT preview"
        }
      ],
      de: {
        badge: "Top-Hit · Windows",
        tagline: "Lokales Business-, Projekt-, Protokoll- & Finanz-Cockpit",
        summary:
          "Aufgaben, Kanban, Kalender, Zeiterfassung, Besprechungsprotokolle & Rechnungen als A4-PDF, Cashflow/USt, CRM & Verträge — 100 % lokal in SQLite.",
        features: [
          "Executive-Cockpit mit Tagesfokus, Kanban, Kalender & Roadmap",
          "Besprechungsprotokolle (Strg+M) mit TOPs, Beschlüssen & A4-PDF-Export",
          "Rechnungen & Geschäftsbriefe inkl. §-35a-GmbHG-Check & MwSt-Rechner",
          "Finanzen, Fixkosten, Kündigungs-Warnungen, Cashflow & CSV-Export",
          "Mandanten, Kunden/CRM, Zeiterfassung & Vertrags-/Wissensdatenbank",
          "100 % lokal in SQLite mit automatischen 14-Tage-Backups, kein Abo"
        ]
      },
      en: {
        badge: "Top Pick · Windows",
        tagline: "Local Business, Project, Minutes & Finance Command Center",
        summary:
          "Tasks, Kanban, calendar, time tracking, meeting minutes & invoices as A4 PDF, cashflow/VAT tracking, CRM & contracts — 100% local SQLite.",
        features: [
          "Executive cockpit with daily focus, Kanban, calendar & roadmap",
          "Structured meeting minutes (Ctrl+M) with decisions & A4 PDF export",
          "Invoices & business letters with statutory compliance & VAT calculator",
          "Finances, recurring costs, notice alerts, cashflow charts & CSV export",
          "Multi-company setup, CRM contacts, timesheets & contract vault",
          "100% local SQLite database with automatic 14-day backups, zero cloud"
        ]
      }
    },
    {
      id: "allinonebaby",
      repo: "AllinOneBaby",
      name: "AllinOneBaby",
      version: "1.1.0",
      platform: "android",
      featured: true,
      license: "GNU GPL-3.0",
      icon: "assets/icons/allinonebaby.png",
      fullBleedIcon: true,
      packageType: "Android 8+ (APK) · Kotlin & Jetpack Compose (100 % Offline)",
      screenshots: [
        {
          src: "assets/screenshots/allinonebaby/demo.gif",
          captionDe: "Echter Android-Walkthrough · Dashboard, U-Heft, Still-Timer, HQ-Wiegenlieder, Hörbücher & Erste Hilfe",
          captionEn: "Real Android walkthrough · Home, Checkups, Feeding, HQ Lullabies, Audiobooks & First Aid"
        },
        {
          src: "assets/screenshots/allinonebaby/01-home-health-feeding.png",
          captionDe: "Dashboard mit 1-Tipp Schnell-Log, U-Heft/Fieber-Protokoll & Still-/Fläschchen-Tracker",
          captionEn: "Home dashboard with 1-tap Quick Log, Health/Checkups & Nursing/Bottle tracker"
        },
        {
          src: "assets/screenshots/allinonebaby/02-lullabies-audiobooks-firstaid.png",
          captionDe: "10 HQ Stereo-Wiegenlieder, 4 × 30+ Min. Offline-Hörbücher & 12 illustrierte Erste-Hilfe-Notfälle",
          captionEn: "10 HQ Stereo Lullabies, 4 × 30+ Min. Studio Audiobooks & 12 Illustrated First-Aid Guides"
        }
      ],
      de: {
        badge: "Neu · Top-Hit · Android",
        tagline: "All-in-One Offline Baby-Begleiter für Eltern (DE & EN)",
        summary:
          "Still- & Fläschchen-Tracker mit 7/14/30-Tage-Trend-Analyse & 24h-Timeline, Baby-Profilfoto im Arzt-PDF, U-Heft & STIKO, 10 HQ Stereo-Wiegenlieder, 4 × 30+ Min. Studio-Hörbücher, 12 illustrierte Erste-Hilfe-Notfälle + CPR-Metronom & MP4-Zeitraffer — ohne Internet-Berechtigung.",
        features: [
          "100 % Offline ohne INTERNET-Berechtigung, ohne Konto & ohne Werbung",
          "Still-Timer (L/R), Fläschchen, Schnell-Windel-Dialog, 7/14/30-Tage-Trendcharts & 24h-Timeline",
          "Fieber-/Medizin-Protokoll, Gelbes U-Heft (U1–U9), STIKO & 1-Tipp Arzt-PDF mit Baby-Profilfoto",
          "10 HQ Stereo-Wiegenlieder & Einschlaf-Loops + 4 × 30+ Min. Studio-Hörbücher",
          "12 illustrierte Erste-Hilfe-Notfälle, 110-BPM Baby-CPR-Metronom & 112-Schnellwahl",
          "Privates Fotoalbum mit MP4-Zeitraffer, Still-Lampe, TOG-Guide & 4-stelligem PIN"
        ]
      },
      en: {
        badge: "New · Top Pick · Android",
        tagline: "All-in-One 100% Offline Baby Companion for Parents (EN & DE)",
        summary:
          "Nursing & bottle tracker with 7/14/30-day trend analytics & 24h timeline, baby profile photo in Doctor PDF, U-checkups, 10 HQ stereo lullabies, 4 × 30+ min studio audiobooks, 12 illustrated first-aid cards + 110 BPM CPR metronome & MP4 timelapse — zero INTERNET permission.",
        features: [
          "100% Offline with ZERO INTERNET permission, zero accounts & zero ads",
          "Nursing timer (L/R), quick diaper picker, 7/14/30-day trend bar charts & 24h timeline",
          "Timestamped fever & meds log, U1–U9 checkups, vaccines & 1-tap Doctor PDF with baby photo",
          "10 HQ stereo lullabies & sleep loops + 4 × 30+ min offline studio audiobooks",
          "12 illustrated first-aid emergency cards, 110 BPM Baby CPR metronome & 112 dialer",
          "Private Photo Vault with MP4 timelapse, melatonin nightlight, TOG guide & PIN lock"
        ]
      }
    },
    {
      id: "sunglasses",
      repo: "Sunglasses",
      name: "Sunglasses",
      version: "4.4.0",
      platform: "android",
      featured: true,
      license: "GNU GPL-3.0",
      icon: "assets/icons/sunglasses.svg",
      fullBleedIcon: true,
      packageType: "Android 8+ (APK) · Kotlin & Jetpack Compose",
      screenshots: [
        {
          src: "assets/screenshots/sunglasses/demo.gif",
          captionDe: "Echter Android-Walkthrough · Alle 10 Module, Tiefen-Scan, Vault, DNS-VPN & Optionen",
          captionEn: "Real Android walkthrough · All 10 modules, deep scan, Vault, DNS-VPN & settings"
        },
        {
          src: "assets/screenshots/sunglasses/01-modules-lock-vpn.png",
          captionDe: "Master-Passwort (Keystore), 10 Sicherheits-Module & 1-Klick Super-Schutz (DNS-VPN)",
          captionEn: "Master Password (Keystore), 10 Security Modules & 1-Click Super Protection (DNS-VPN)"
        },
        {
          src: "assets/screenshots/sunglasses/02-health-modules-settings.png",
          captionDe: "EXIF/Ghost-Cam/Phishing-Module, System Health Backdoor-Scan & Optionen",
          captionEn: "EXIF/Ghost-Cam/Phishing modules, System Health backdoor scan & settings"
        }
      ],
      de: {
        badge: "Top-Hit · Android",
        tagline: "Modulare Datenschutz- & Sicherheits-Suite (10 Module)",
        summary:
          "AES-256-GCM-Medientresor mit Köder-Passwort, Flip-to-Escape, Einbrecher-Selfie, Adblock-DNS-VPN + Tor, Ghost-Cam, AirTag- & WLAN-Kamera-Radar.",
        features: [
          "AES-256-GCM Tresor + Köder-Passwort (Decoy Vault)",
          "Flip-to-Escape, Display-Aus-Panikwechsel & Einbrecher-Selfie",
          "Anonymer Multi-Tab-Browser + lokales DNS-Adblock-VPN & Tor",
          "System-Health-, Backdoor- & X.509-Zertifikatsprüfung",
          "Ghost-Cam & EXIF-/GPS-Foto-Wäscher direkt im RAM",
          "Phishing-Checker, BLE-AirTag- & WLAN-Kamera-Scanner"
        ]
      },
      en: {
        badge: "Top Pick · Android",
        tagline: "Modular Privacy & Security Suite (10 Modules)",
        summary:
          "Hardware-backed AES-256-GCM Vault with Decoy Password, Flip-to-Escape, Intruder Selfie, local DNS Adblock VPN + Tor, Ghost-Cam, BLE & Wi-Fi Camera Radar.",
        features: [
          "AES-256-GCM media vault + plausible Decoy Password mode",
          "Flip-to-Escape, screen-off panic switch & Intruder Selfie",
          "Multi-tab adblock browser + local DNS split-VPN & Orbot/Tor",
          "System Health, Backdoor & X.509 app signature inspector",
          "In-RAM Ghost-Cam & EXIF/GPS metadata scrubber",
          "HEAD-only phishing inspector, BLE AirTag & Wi-Fi camera radar"
        ]
      }
    },
    {
      id: "andromedalink",
      repo: "AndromedaLink",
      name: "AndromedaLink",
      version: "1.6.0",
      platform: "windows",
      featured: true,
      license: "GNU GPL-3.0",
      icon: "assets/icons/andromedalink.png",
      fullBleedIcon: true,
      packageType: "Windows 10/11 (x64) · Portable .exe (WPF)",
      screenshots: [
        {
          src: "assets/screenshots/andromedalink/demo.gif",
          captionDe: "UI-Walkthrough · WLAN-Scan, QR-Pairing, 60-FPS-Mirroring & Datei-Explorer",
          captionEn: "UI walkthrough · Wi-Fi scan, QR pairing, 60 FPS mirroring & File Explorer"
        },
        {
          src: "assets/screenshots/andromedalink/01-wireless-mirror.png",
          captionDe: "Kabellose 60-FPS-Smartphone-Steuerung mit Virtuellem Modus & Telemetrie",
          captionEn: "Wireless 60 FPS Android control with Virtual Mode & live telemetry"
        },
        {
          src: "assets/screenshots/andromedalink/02-file-explorer.png",
          captionDe: "Integrierter Smartphone-Datei-Explorer mit Drag & Drop",
          captionEn: "Built-in Android file explorer with drag & drop transfer"
        }
      ],
      de: {
        badge: "Top-Hit · Windows",
        tagline: "Kabellose Android-Steuerung & Datei-Explorer am PC",
        summary:
          "Native Windows-11-Oberfläche für scrcpy & ADB mit QR-Code-Pairing, automatischer Netzwerk-Erkennung, WLAN-Sicherheitsbadge & Datei-Explorer.",
        features: [
          "Flüssiges kabelloses Screen-Mirroring (scrcpy)",
          "Sekundenschnelles QR-Pairing & Auto-Reconnect",
          "Integrierter Smartphone-Datei-Explorer unter Windows",
          "Live-WLAN-Sicherheitsanzeige direkt in der Titelleiste",
          "mDNS-Geräteerkennung & gespeicherte Smartphones",
          "Alles enthalten — kein manuelles ADB-Setup nötig"
        ]
      },
      en: {
        badge: "Top Pick · Windows",
        tagline: "Wireless Android Control & File Explorer for Windows",
        summary:
          "Native Windows 11 GUI for scrcpy & ADB featuring instant QR pairing, automatic mDNS discovery, Wi-Fi security indicator & built-in file explorer.",
        features: [
          "Low-latency wireless Android screen mirroring (scrcpy)",
          "Instant QR-code pairing & saved-device auto-reconnect",
          "Built-in Windows file explorer for connected phones",
          "Live Wi-Fi security status indicator in the titlebar",
          "Automatic mDNS device discovery on your local network",
          "Self-contained portable .exe — zero manual ADB setup"
        ]
      }
    },
    {
      id: "2do-listy",
      repo: "2-DO-Listy",
      name: "2_DO_Listy",
      version: "1.1.0",
      platform: "windows",
      featured: false,
      license: "GNU GPL-3.0",
      icon: "assets/icons/2do-listy.png",
      packageType: "Windows 10/11 (x64) · USB-Portable .exe",
      screenshots: [
        {
          src: "assets/screenshots/2do-listy/demo.gif",
          captionDe: "Live-Walkthrough · To-Do-Board, Stufen-Ladder, ISO-Kalender & AES-256 Tresor",
          captionEn: "Interactive walkthrough · Task board, Ladder steps, ISO calendar & AES-256 Vault"
        },
        {
          src: "assets/screenshots/2do-listy/01-board-ladder.png",
          captionDe: "Projekt- & To-Do-Board mit Schritt-für-Schritt-Ladder",
          captionEn: "Project & To-Do board with step-by-step ladder workflow"
        },
        {
          src: "assets/screenshots/2do-listy/02-calendar-vault.png",
          captionDe: "ISO-Kalenderwochen-Ansicht & lokaler AES-256-GCM Tresor",
          captionEn: "ISO-week calendar view & local AES-256-GCM encrypted vault"
        }
      ],
      de: {
        badge: "Portabel · Windows",
        tagline: "Offline To-Do-Board, Kalender & AES-256-Tresor",
        summary:
          "Komplettes Projekt- & Aufgaben-Center direkt auf dem USB-Stick: Board, Stufen-Editor, ISO-Kalender, Dokumenten-Hub & AES-256-GCM-Tresor.",
        features: [
          "To-Do-Board, Schritt-für-Schritt-Ladder & ISO-Kalender",
          "AES-256-GCM + PBKDF2-SHA512 verschlüsselter Tresor",
          "Dokumenten-Hub & Rich-Content-Editor für Projekte",
          "100 % USB-portabel (Datenordner direkt neben der .exe)",
          "1-Klick Komplett-Backup als ZIP-Archiv",
          "Kein Cloud-Zwang, kein Benutzerkonto, kein Abo"
        ]
      },
      en: {
        badge: "Portable · Windows",
        tagline: "Offline Task Board, Calendar & AES-256 Vault",
        summary:
          "Portable project & to-do command center for your PC or USB stick: task board, step ladder editor, ISO calendar, documents hub & AES-256-GCM vault.",
        features: [
          "Task board, step-by-step ladder editor & ISO calendar",
          "Zero-knowledge AES-256-GCM + PBKDF2-SHA512 encrypted vault",
          "Built-in documents hub & rich project notes editor",
          "100% USB-portable (all data stored beside the .exe)",
          "One-click full workspace ZIP backup",
          "Zero cloud lock-in, zero account required"
        ]
      }
    },
    {
      id: "apartmos",
      repo: "Apartmos",
      name: "Apartmos",
      version: "1.1.0",
      platform: "windows",
      featured: false,
      license: "GNU GPL-3.0",
      icon: "assets/icons/apartmos.png",
      fullBleedIcon: true,
      packageType: "Windows 10/11 (x64) · Portable .exe (Electron)",
      screenshots: [
        {
          src: "assets/screenshots/apartmos/demo.gif",
          captionDe: "Live-Walkthrough · 3D-MapLibre-Karte, Familien-Score & Inserat-Details",
          captionEn: "Interactive walkthrough · 3D MapLibre map, Family Score & listing details"
        },
        {
          src: "assets/screenshots/apartmos/01-map-listings.png",
          captionDe: "Wohnungssuche mit 3D-Karte, Familien-Score, Supermärkten & Arbeitsweg",
          captionEn: "Apartment search with 3D map, Family Score, supermarkets & commute"
        },
        {
          src: "assets/screenshots/apartmos/02-listing-detail.png",
          captionDe: "Detail-Ansicht mit Echtheitsprüfung, Route & Nahversorgung",
          captionEn: "Listing details with authenticity badge, route & nearby amenities"
        }
      ],
      de: {
        badge: "Immobilien · Windows",
        tagline: "Wohnungsfinder für Europa & USA mit Familien-Score",
        summary:
          "Interaktive MapLibre-3D-Kartensuche mit Familienfreundlichkeits-Bewertung, nahen Supermärkten, Arbeitsweg-Analyse & Echtheitsprüfung.",
        features: [
          "Abdeckung für Europa und die gesamten USA",
          "Open-Source MapLibre GL Karte ohne API-Key",
          "Familien-Score, Supermärkte & Arbeitsweg auf einen Blick",
          "Integrierte Echtheitsprüfung für Inserate",
          "Optionaler eigener RentCast-Key für US-MLS-Daten",
          "Lokale Favoriten ohne Benutzerkonto & Werbeflut"
        ]
      },
      en: {
        badge: "Housing · Windows",
        tagline: "Apartment Finder for Europe & USA with Family Score",
        summary:
          "Interactive MapLibre 3D apartment search with family-friendliness scoring, nearby supermarkets, commute timing & listing authenticity checks.",
        features: [
          "Covers Europe and the entire United States",
          "Open-source MapLibre GL 3D map (no API key needed)",
          "Family score, nearby grocery stores & commute context",
          "Automated listing authenticity & plausibility checks",
          "Optional bring-your-own RentCast API key for US MLS",
          "Local favorites with zero account or ad clutter"
        ]
      }
    },
    {
      id: "findyoursim",
      repo: "FindYourSim",
      name: "FindYourSim",
      version: "3.0.0",
      platform: "windows",
      featured: false,
      license: "GNU GPL-3.0",
      icon: "assets/icons/findyoursim.png",
      packageType: "Windows 10/11 (x64) · Portable .exe (WPF)",
      screenshots: [
        {
          src: "assets/screenshots/findyoursim/demo.gif",
          captionDe: "Live-Walkthrough · DE-Testsieger, Live-Deep-Search-Konsole, USA & Reise-eSIM",
          captionEn: "Interactive walkthrough · DE winners, live Deep-Search telemetry, US & eSIM"
        },
        {
          src: "assets/screenshots/findyoursim/01-de-comparison.png",
          captionDe: "Unabhängige Testsieger & Effektivpreis-Analyse für Deutschland",
          captionEn: "Independent winners & effective-cost breakdown for Germany"
        },
        {
          src: "assets/screenshots/findyoursim/02-us-deepsearch.png",
          captionDe: "US-Carrier-Vergleich mit Live-HTTP-Telemetrie & EZB-EUR-Umrechnung",
          captionEn: "US carrier comparison with live HTTP telemetry & ECB EUR conversion"
        }
      ],
      de: {
        badge: "Tarif-Check · Windows",
        tagline: "Unabhängiger Live-Deep-Search SIM- & eSIM-Vergleich",
        summary:
          "Vergleicht Mobilfunk-, SIM- & Reise-eSIM-Anbieter in DE, USA, AT, CH & UK per echter Live-HTTP-Prüfung, mit Live-EZB-Kurs & CSV-Export.",
        features: [
          "Multi-Länder-Abdeckung: DE, USA, AT, CH & UK + Reise-eSIM",
          "Echte Live-HTTP-Prüfung mit Telemetrie-Konsole",
          "Unabhängiges Ranking ohne Affiliate-Manipulation",
          "Live-EZB-Wechselkurs (USD ↔ EUR)",
          "1-Klick CSV-Export der kompletten Tarifanalyse",
          "Schlankes portables Windows-Tool ohne Tracking"
        ]
      },
      en: {
        badge: "Carrier Intel · Windows",
        tagline: "Independent Live Deep-Search SIM & eSIM Comparator",
        summary:
          "Compares mobile carriers, MVNOs & travel eSIM plans across DE, US, AT, CH & UK using real live HTTP verification, live ECB FX rates & CSV export.",
        features: [
          "Multi-country coverage: DE, US, AT, CH & UK + travel eSIM",
          "Real live HTTP carrier checks with telemetry console",
          "Objective comparison with zero affiliate bias",
          "Real-time ECB currency toggle (USD ↔ EUR)",
          "One-click CSV export of your full comparison",
          "Lightweight portable Windows app, zero tracking"
        ]
      }
    }
  ]
};
