## Preporuka za upotrebu u budućim projektima

Postojeći projekat može se koristiti kao osnova za sisteme kontrole pristupa zasnovane na ulogama (RBAC – *Role-Based Access Control*). Omogućava jednostavno i efikasno upravljanje pravima pristupa korisnika, gde su dozvole grupisane po ulogama, a korisnicima se dodeljuju odgovarajuće uloge u skladu sa njihovim funkcijama u sistemu.

### Prednosti uvođenja RBAC modela

- Centralizovano i jasno upravljanje pravima pristupa  
- Povećana bezbednost kroz ograničavanje privilegija po ulozi  
- Uloge nisu striktno definisane i mogu se prilagođavati poslovnim potrebama, što omogućava visoku fleksibilnost  
- Laka primenljivost u različitim oblastima (IT, HR, zdravstvo, e-commerce...)

### Potencijalna proširenja i dorade za buduću upotrebu

Za punu integraciju u konkretne sisteme, postojeći projekat bi zahtevao manje prilagođavanje, u zavisnosti od zahteva:

- Dodavanje dodatnih endpoint-a za nove potrebe sistema  
- Proširenje logike autorizacije korišćenjem Casbin Enforcer-a sa prilagođenim izvorom politike (npr. baza podataka – preporučuje se zbog veće fleksibilnosti i mogućnosti nadogradnje)  
- Prilagođavanje interfejsa za lakše upravljanje pravilima pristupa (grafički prikaz pravila, jednostavan unos i validacija)
- U aplikaciju se može dodati middleware (koristi metodu enforce()) koji vrši proveru kontrole pristupa, a koristi se tako što se poziva pre izvršavanja ruta kojima je potreban određeni nivo ovlašćenja."

### Primer moguće primene

Moguće je definisati različite uloge, u zavisnosti od potreba sistema:

- `Admin` – puna prava pristupa  
- `Developer` – pristup samo razvojnim resursima  
- `Tester` – pristup samo test okruženjima  

Uloge se mogu fleksibilno definisati i proširivati u skladu sa promenama i razvojem organizacije.

---

## Kombinacija RBAC + ABAC

Ukoliko je potrebna još finija kontrola pristupa, moguće je kombinovati **RBAC** i **ABAC** modele kontrole pristupa. U tom slučaju, preporučuje se korišćenje baze podataka kao izvora pravila i podataka o korisnicima.

Na primer:

- Jedna tabela za skladištenje pravila i uloga (RBAC)  
- Tabela `Users` za čuvanje atributa korisnika koji se koriste u ABAC modelu  

Kombinovanjem ovih pristupa dobija se sistem sa snažnom i fleksibilnom autorizacijom, pogodan za kompleksne sisteme.

### Predlog implementacije

- **RBAC**: koristi se tabela `policy` iz koje se uzimaju uloge korisnika  
- **ABAC**: dodaje se tabela `Users` sa atributima korisnika (npr. `location`, `team`, `status`, `access_level`)  
- Casbin Enforcer se konfiguriše da koristi oba izvora za donošenje odluka

### Primer upotrebe

Korisnik ima ulogu `developer`, ali se dodatno proverava:

- Da li pripada određenom timu (`team = 'frontend'`)  
- Da li radi iz određene lokacije (`location = 'Serbia'`)  

---

## Zaključak

Projekat već koristi **RBAC**, na čemu je i fokus, i demonstrira rad **ABAC** modela kroz jednostavan primer. Implementacija RBAC-a donosi značajne prednosti u upravljanju pristupom i postavlja temelj za dalju nadogradnju ka kombinovanom RBAC+ABAC modelu. Uvođenjem baze kao centralnog izvora pravila i atributa, sistem postaje fleksibilan i prilagodljiv različitim poslovnim scenarijima.
