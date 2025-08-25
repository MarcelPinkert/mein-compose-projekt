Reflexion

Der entscheidende Moment:
Mein größter Aha-Effekt war, als ich gemerkt habe, dass ich die komplette Anwendung mit nur einem Befehl docker-compose up starten konnte. Vorher musste ich mir oft überlegen, wie die einzelnen Container gestartet und verbunden werden. Mit Compose ging alles automatisch – App und Redis liefen sofort zusammen, ohne dass ich extra manuell etwas konfigurieren musste.

Service-Kommunikation:
Ich habe verstanden, dass mein App-Container den Redis-Container über den Servicenamen in der docker-compose.yml finden konnte. Entscheidend war, dass Docker Compose automatisch ein eigenes Netzwerk erstellt hat, in dem die Container über ihre Servicenamen miteinander sprechen können. Der Name redis in der Konfiguration war also der Schlüssel dafür, dass meine App wusste, wohin sie sich verbinden muss.

Datenverlust:
Nachdem ich docker-compose down ausgeführt habe, war der Zählerstand wieder auf Null gesetzt, als ich die Container neu gestartet habe. Das liegt daran, dass beim Herunterfahren mit down die Container (und damit auch die darin gespeicherten Daten) gelöscht wurden. Da ich kein Volume für Redis definiert hatte, gingen die Daten verloren. Beim nächsten Mal weiß ich, dass ich ein Volume in meiner Compose-Datei anlegen muss, um den Zählerstand auch nach einem Neustart zu behalten.