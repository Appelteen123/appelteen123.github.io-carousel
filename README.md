# Turf Slotmachine

## Eventscherm op een tweede apparaat

De slotmachine stuurt alleen een resultaat door wanneer de drie middelste symbolen gelijk zijn.
Het eventscherm opent u op het tweede apparaat via `display.html`. Klik daar op **Start
Turf-scherm**; het geopende Turf-tabblad navigeert bij iedere volgende winst naar het bijbehorende
event.

De apparaten synchroniseren via Firebase Realtime Database:

1. Maak in Firebase een project en een Realtime Database aan.
2. Kopieer de database-URL naar `SYNC_DATABASE_URL` in `sync-config.js` (zonder `/` aan het einde).
3. Configureer de database zodat de slotmachine de locatie `/slotmachine/latest` kan lezen en
   bij een winst kan bijwerken. Voor een tijdelijke test kan dit met de regels hieronder:
   ```json
   {
     "rules": {
       "slotmachine": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```
4. Host de bestanden via HTTPS en open dezelfde site op beide apparaten.

De Firebase-database is nog niet geconfigureerd in deze repository. Stel de toegangsregels
zorgvuldig in: de tijdelijke testregels geven iedereen schrijfrechten en laten bezoekers de
eventweergave beïnvloeden. Gebruik die regels niet voor publiek gebruik; daarvoor is authenticatie
of een beveiligde backend nodig.