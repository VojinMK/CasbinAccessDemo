# CasbinAccessDemo – ASP.NET CORE autorizacija pomoću Casbin.NET-a

CasbinAccessDemo je edukativni ASP.NET Core Web API projekat koji demonstrira kako se može implementirati policy-based autorizacija pomoću open-source biblioteke Casbin.NET. Za razliku od tradicionalnog sistema u ASP.NET-u, gde su pravila ugrađena u kod ili atribute, Casbin omogućava da se pravila dinamički definišu i menjaju – iz baze ili fajla, bez potrebe za ponovnim pokretanjem aplikacije.

## Ključne karakteristike:

- Koristi se RBAC (Role-Based Access Control) model, gde korisnici dobijaju uloge, a uloge imaju određene dozvole.
- Dinamičko upravljanje pravilima: Putem dostupnih API endpoint-a moguće je u toku rada aplikacije dodeljivati uloge korisnicima, dodeljivati dozvole rolama, brisati pravila i korisnike, čitati sva pravila i korisnike iz fajla ili baze.
- Dva režima skladištenja pravila i korisnika:
  - File – pravila se čitaju i čuvaju u CSV fajlu (Policy.csv)
  - Database – pravila se čuvaju u SQLite bazi koristeći Entity Framework Core
- Bez autentifikacije – Aplikacija koristi hardkodovana korisnička imena u zaglavlju HTTP zahteva za potrebe demonstracije. Ovo omogućava fokus na autorizaciju, a ne na login mehanizam, odnosno autentifikaciju.

## Tehnologije korišćene u projektu:

- ASP.NET Core Web API
- Casbin.NET (RBAC model)
- SQLite (za Database Adapter)
- Entity Framework Core (migracije i rad sa bazom)
- Swagger
- React
## Kako pokrenuti projekat

U ovom delu ćemo objasniti kako pokrenuti projekat. Pre pokretanja potrebno je instalirati Visual Studio, Visual Studio Code (za frontend, opciono, preglednije), Node.js, Git i .NET.

1. Prvo, preuzmi izvorni kod aplikacije na svoj računar. Postoje dva načina:
• Kloniranje iz GitLab repozitorijuma (preporučeno). Oba opcije zahtevaju da imaš instaliran Git na računaru. Ako nemaš Git, možeš ga preuzeti sa https://git-scm.com.
Koraci:
    o Otvori terminal (Command Prompt / PowerShell / bash).
    o Prvo, napravi folder gde želiš da smestiš projekat. Na primer, u terminalu otkucaj:
    ```bash
    mkdir CasbinAccessDemo
    cd CasbinAccessDemo
    ```

    o Zatim pokreni sledeću komandu da kloniraš projekat:
    ```bash
    git clone https://gitlab10.enlightitsourcing.com/internship/casbinnet_research.git
    ```
    Git će preuzeti celokupan projekat u trenutni direktorijum. Sve datoteke i istorija verzija biće preuzeti automatski.
    
    o Nakon što završi kloniranje, pređi u folder sa projektom.
    o Pokreni ovu komandu da proveriš da li je sve u redu, primer:
    ```bash
    git status
    ```
    On branch master  
    Your branch is up to date with 'origin/master'.  
    nothing to commit, working tree clean  

    o Zatim proveri log da vidiš da li je sve tu, primer:
    ```bash
    git log
    ```
    commit da5469e68bc7ad9293d72ec218a2732337c505ad (HEAD -> master, origin/main, origin/HEAD)  
    Author: w3schools-test  
    Date: Wed Apr 28 08:42:37 2021 +0000  
    Added configuration for GitHub Pages  
    commit 7550c4e54171d6aa060d42f30513d6857e7ae0e4  
    Merge: e2ccf59 3361404  
    Author: w3schools test  
    Date: Wed Apr 28 08:16:52 2021 +0000  
    Merge branch 'update-readme' into 'master'  
    Update readme with branches info  
    See merge request w3schools-test/hello-world!1  
    ...  

    o Otvori CasbinDemoAccess.sln.

• Preuzimanje ZIP arhive (bez Git-a)
    o Otvori repozitorijum u pregledaču.
    o Klikni na dugme “Code”.
    o U sekciji “Download source code” klikni na “zip”.
    o Raspakuj preuzeti fajl na željenu lokaciju (npr. Desktop ili folder za projekte).
    o Otvori CasbinDemoAccess.sln koji se nalazi u folderu projekta.

2. Instaliraj potrebne alate, projekat koristi:
• .NET 9 SDK (proveri da li imaš instaliran .NET SDK pokretanjem komande dotnet --version u terminalu)
• (opciono) SQLite Viewer ako želiš da pregledaš bazu vizuelno. To je moguće instalirati u Visual Studio-u u sekciji Extensions.
• Za testiranje API-ja koristiće se Swagger, koji se otvara u pregledaču kada je aplikacija pokrenuta.

3. Instalacija zavisnosti vrši se putem metode dotnet restore, koja se pokreće u root folderu projekta.

4. U fajlu appsettings.json nalazi se podešavanje koji adapter se koristi za učitavanje/čuvanje pravila:

"Casbin": {
    "Adapter": "db" //db-DatabaseAdapter file-FileAdapter
}

File znači da se koristi Policy.csv fajl, dok db označava korišćenje SQLite baze za čuvanje/učitavanje politika.

5. Nakon što smo preuzeli projekat i otvorili ga u Visual Studio-u:
• Klikni na **Build > Build Solution** da bi instalirao zavisnosti.
• Klikni na **Start** da pokreneš aplikaciju (ili pritisni **F5**).

6. Folder “frontend” otvoriti u Visual Studio Code-u. Otvoriti terminal (**Terminal → New Terminal**), u terminalu ukucati:
```bash
   npm install
```
što je potrebno da bi se instalirale sve potrebne zavisnosti iz projekta. Kada se proces instaliranja završi, pokrenuti projekat – u terminalu ukucati:
```bash
   npm start
```
To će otvoriti projekat u browser-u.

7. U slučaju da se komunikacija ne odvija kako treba, proveriti **PORT** na backend-u u fajlu `launchSettings.json` (na kom portu se pokreće backend), `appSettings.json` gde se nalazi `"frontend_url"`. U `/frontend` folderu nalazi se fajl `endpoints.js` u kome se nalazi URL svih endpointa – tu je takođe potrebno proveriti port.

## Struktura projekta

### Backend Struktura

Ova tabela sadrži opis osnovne strukture backend-a koji se nalazi u folderu “/CasbinAccessDemo”.

| **Folder/Fajl**                  | **Sadržaj i svrha**                                                                                                                                                                            |
|----------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Controllers/**                 | Sadrži dva foldera – ABAC i RBAC – koji sadrže kontrolere koji se koriste u zavisnosti od izabranog modela kontrole pristupa.                                                               |
|                                  | Sadrži i fajl `ControllerVisibilityManager.cs`, koji služi da, u zavisnosti od modela kontrole pristupa, isključi određene endpointe. Tu je i `AccessController.cs`, koji sadrži endpoint koji vraća izabrani model kontrole pristupa, što se koristi za frontend i simulaciju autentifikacije. |
| **Controllers/RbacControllers**  | Sadrži API kontrolere. Ovi fajlovi predstavljaju krajnje tačke (endpointe) koje frontend ili Swagger može da pozove.                                                                       |
|                                  | Na primer: `AdminController.cs` kao najkompleksniji kontroler u ovom projektu koristi `CasbinAuthorizationService` koji implementira Enforcer logiku da omogući samo adminima da pristupe admin panelu, dodaju nove korisnike i pravila, brišu postojeće korisnike i pravila, pregledaju sve korisnike i pravila. |
|                                  | Pored `AdminController-a` imamo i `ProfileController` koji sadrži metode za ažuriranje profila i pristup profilu. `PolicyController` služi za CRUD nad pravilima koje Casbin koristi. |
| **Controllers/AbacControllers**  | U ovom folderu nalazi se `AbacController.js`, koji proverava da li korisnik može da pristupi sadržaju na osnovu njegovih atributa (aktivan samo kada se koristi ABAC). |
| **Services/**                    | Sadrži servise koji obavljaju logiku autorizacije. Ovde se nalazi klasa `CasbinAuthorizationService.cs` koja implementira Casbin logiku i sadrži metode za kontrolu pristupa, dodavanje i brisanje korisnika i pravila. |
| **Services/DataAccess**          | Ovde se nalazi klasa `CasbinStrategyFactory.cs`, koja u zavisnosti od izabranog adaptera (fajl ili baza) koristi jedan od fajlova u folderu `Strategies`. U tom folderu nalazi se interfejs `IResultProvider.cs`, koji sadrži potpise potrebnih metoda koje fajlovi `FileResultStrategy.cs` i `DbResultStrategy.cs` koriste da bi radili sa odgovarajućim izvorom podataka (fajl ili baza). |
| **Data/**                        | Sadrži EF Core kontekst koji se koristi ako se koristi Database Adapter (baza kao izvor pravila i uloga). To je `AppDbContext.cs` u slučaju da je u `appsettings.json` za adapter postavljena baza. |
|                                  | Postoji i `UpdateProfileRequest.cs` koji služi kao DTO prilikom ažuriranja profila. |
| **Data/AbacUserData**            | Sadrži klasu `FakeUserStore.cs`, koja služi prilikom demonstriranja rada ABAC-a. Sadrži listu korisnika i metodu koja vraća određenog korisnika na osnovu username-a. |
| **Casbin/RBAC**                  | Folder koji sadrži statičke fajlove povezane sa Casbin-om, kao što su: `model.conf`: definiše strukturu i ponašanje Casbin Modela (RBAC model), `policy.csv`: lista pravila pristupa (ko šta radi nad kojim resursom). |
| **Casbin/ABAC**                  | U ovom folderu se nalazi `abacModel.conf`, koji definiše strukturu Casbin modela kada se koristi ABAC, kao i `abacPolicy.csv`, koji sadrži pravila kontrole pristupa koja koristi Casbin u slučaju da je u `appsettings.json` podešeno da je model kontrole pristupa ABAC. |
| **Program.cs**                   | Glavni fajl za pokretanje aplikacije – konfiguriše Casbin, servise, rutiranje, itd. |
| **appsettings.json**             | Konfiguracioni fajl. Ovde se bira adapter (Casbin: db/file) i definišu opcije za bazu podataka, kao i model kontrole pristupa ("UsedAccessModel": "rbac/abac"). |
| **casbin.db**                    | SQLite fajl u kome se čuvaju pravila pristupa u tabeli “Casbin_rule”. Automatski se kreira nakon pokretanja migracije, što je omogućeno u `Program.cs` prilikom pokretanja aplikacije. |

### Frontend Struktura

U ovoj tabeli će biti opisana osnovna struktura frontend (React) projekta:

| **Folder/Fajl**                  | **Sadržaj i svrha**                                                                                                                                                                            |
|----------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **/src/authContext**             | Sadrži dva fajla: `AccessModelContext.js`, koji definiše koji model kontrole pristupa je izabran i prikazuje početnu stranicu u skladu sa tim, i `AuthContext.js`, koji simulira autentifikaciju – na osnovu unetog username-a vraća rolu, koja se zatim propušta kroz aplikaciju (koristi se kada je RBAC). |
| **/src/pages/Admin**             | Folder koji definiše admin logiku u aplikaciji. Sadrži fajlove: `AdminPage.js`, `PolicesManagment.js`, `RolesManagment.js` i `UsersManagment.js`, koji definišu izgled stranica putem kojih admin vrši kontrolu i pregled dostupnih podataka. |
| **/src/pages/Login**             | Sadrži `LoginPage.js`, koji definiše izgled početne stranice kada se koristi RBAC i vrši redirekciju korisnika na odgovarajuću sekciju na osnovu uloge tog korisnika. |
| **/src/pages/User**              | Dva fajla: `ProfilePage.js` i `UserPage.js`. Prvi fajl sadrži strukturu profila korisnika i služi da se prikažu osnovne informacije o korisniku, dok `UserPage.js` definiše strukturu sekcije korisnika koji ima ulogu “user”. |
| **/src/pages/About**             | Sadrži fajl `AboutPage.js`, koji definiše izgled About stranice kojoj može da pristupi svaki registrovani korisnik. Ukoliko korisnik ima ulogu “none”, biće preusmeren direktno na ovu sekciju. |
| **/src/pages/Abac**              | U ovom folderu se nalazi `AbacTestPage.js`, koji definiše strukturu stranice koja se prikazuje kada se koristi ABAC. |
| **/src/App.js**                  | Glavna komponenta aplikacije – definiše rute i koristi kontekste. |
| **/src/endpoints.js**            | Sadrži sve URL-ove koji se koriste za komunikaciju sa backendom. |
| **/src/index.js**                | Ulazna tačka aplikacije, renderuje aplikaciju. |

## Napomene vezane za projekat

Da bi se bolje razumeo način na koji funkcioniše projekat, u ovoj sekciji biće objašnjene stvari koje mogu izazvati određene dileme.

- Casbin podržava samo određena slova u model fajlu. Pošto za pravilnu logiku dodeljivanja uloga korisnicima moraju već u sistemu postojati određene uloge, bili smo primorani da uloge definišemo u formatu: 
 g2=_, admin. 

- U demonstraciji rada ABAC-a koristili smo klasu FakeUserStore, koja sadrži listu objekata UserDTO i metodu koja na osnovu username-a vraća odgovarajući objekat. ABAC logika ne koristi uloge i korisnike iz baze ili fajla, već samo pravila. Pravila su u formatu: 
 r.sub.Role == "admin" && r.sub.IsRegisteredUser == true, /abac, GET. 

Kod ABAC-a se na prvom mestu nalazi provera atributa, za razliku od RBAC-a, kod kojeg se na tom mestu nalazi uloga kojoj se dodeljuje pravo pristupa. 

Zbog potrebe za postojanjem atributa kako bi se demonstrirao rad ABAC-a, morali smo da ga odvojimo od RBAC-a. Kod RBAC-a korisnici nemaju atribute, a baza sadrži samo tabelu sa korisnicima, ulogama i pravilima. 

- Prilikom pozivanja metode enforce() kod ABAC-a, kao argument se na prvom mestu prosleđuje objekat klase koju smo kreirali (UserDTO), dok se kod RBAC-a prosleđuje samo uloga kao string. 

Metoda u CasbinAuthorizationService koja proverava da li taj objekat ima odgovarajuće atribute da bi pristupio određenom resursu izgleda ovako: 

public Task<bool> EnforceAsyncAbac(UserDto subject, string obj, string act) 
{ 
    var e = _enforcer.Enforce(subject, obj, act); 
    return Task.FromResult(e); 
} 

- Upravo to što se metodi mora proslediti objekat predstavlja ograničenje ABAC modela, jer nas to primorava da, ukoliko koristimo bazu za čuvanje, posedujemo tabelu koja sadrži podatke o korisnicima (DbSet<UserDTO> Users) i iz nje izvlačimo ceo red, koji zatim pretvaramo u objekat putem kog proveravamo pravo pristupa resursu. 

- Prilikom brisanja uloge iz baze (označene sa “g2”), brišu se i sve dozvole koje su dodeljene toj ulozi. Korisnici koji su imali tu ulogu dobijaju ulogu "none", koja predstavlja podrazumevanu ulogu u sistemu. RBAC podržava postojanje različitih uloga i sistem se može prilagoditi potrebama.

## Prikaz UI aplikacije u zavisnoti od uloge korisnika 

Projekat je zasnovan na postojanju tri osnovne uloge: admin, user i none.

Korisnik sa ulogom “admin”, prilikom logovanja, biva preusmeren u sekciju namenjenu administratorima. Ta sekcija sadrži:

- pregled svih podataka i svih korisnika,
- mogućnost dodavanja novog korisnika, promene njegove uloge ili brisanja postojećeg korisnika,
- pregled svih uloga, sa mogućnošću dodavanja nove ili brisanja postojeće (uloge “admin” i “none” nije moguće obrisati jer su osnovne uloge sistema),
- pregled svih pravila, sa opcijama za njihovo dodavanje i brisanje,
- dugme za prikaz i ažuriranje sopstvenog profila,
- kao i About dugme koje otvara stranicu sa informacijama o aplikaciji.

![Admin](docs/UI Pictures/admin.png)

Korisnik sa ulogom “user” ima posebnu sekciju, u kojoj ima mogućnost da:

- pregleda svoj profil i izmeni lične podatke,
- pristupi About sekciji sa informacijama o aplikaciji.

![User](docs/UI Pictures/user.png)

Korisnici koji imaju ulogu “none” smatraju se registrovanim korisnicima i imaju samo mogućnost pristupa About sekciji, na koju će automatski biti preusmereni nakon prijavljivanja.

![About](docs/UI Pictures/about.png)

# Realan poslovni scenario

U okviru internog sistema za upravljanje korisničkim nalozima u IT firmi, postoji potreba da se jasno razgraniče prava pristupa između administratora sistema (**admin**) i zaposlenih korisnika (**user**). Cilj je da se omogući bezbedan, fleksibilan i lako održiv sistem kontrole pristupa bez potrebe za promenama u kodu ili ponovnim pokretanjem aplikacije. **Casbin.NET** se koristi kao centralni mehanizam za autorizaciju sa policy-based RBAC modelom.

## Uloge u sistemu

- **Admin** – IT administrator firme koji ima pun pristup sistemu, dodaje korisnike, dodeljuje uloge i upravlja pravilima pristupa.
- **User** – Zaposleni u firmi koji može da vidi i izmeni samo svoj lični profil i podatke.

## Operacije i dozvole

| Operacija                      | Dostupno adminu | Dostupno user-u |
|-------------------------------|------------------|------------------|
| Dodavanje novog korisnika     | ✅               | ❌               |
| Dodavanje novog pravila       | ✅               | ❌               |
| Pristup admin panelu          | ✅               | ❌               |
| Brisanje postojećeg korisnika | ✅               | ❌               |
| Brisanje postojećeg pravila   | ✅               | ❌               |
| Pregled svih korisnika        | ✅               | ❌               |
| Pregled svih pravila          | ✅               | ❌               |
| Pregled sopstvenog profila    | ✅               | ✅               |
| Ažuriranje sopstvenog profila | ✅               | ✅               |

## Funkcionalnosti admina

- Pristup posebnoj ruti `/admin` koja sadrži funkcije za administraciju.
- Kreiranje novih korisnika putem API-ja `/add-user`.
- Dodavanje novih pravila putem rute `/add-policy`.
- Brisanje korisnika i pravila putem ruta `/delete-user` i `/delete-policy`.
- Pregled svih korisnika i politika pristupa putem `/users` i `/policies`.
- Može pregledati i ažurirati svoj profil putem `/profile`.

## Funkcionalnosti user-a

- Pristupa isključivo svom profilu preko rute `/profile`.
- Može menjati lične podatke kao što su e-mail i broj telefona.
- Nema pristup admin panelu niti rutama koje su namenjene administratorima.
- Ukoliko pokuša da pristupi neautorizovanoj funkcionalnosti (npr. `/admin`, `/users`), dobija odgovor **HTTP 403 – Forbidden**.

Pravila pristupa su jasno definisana i primenjena kroz **Casbin.NET RBAC politiku**. Svaka ruta proverava korisničku ulogu i identitet pomoću **Enforcer-a**. Zahtevi se dinamički evaluiraju – nije potreban restart aplikacije kada se pravilo promeni. **Admin** ima pun pristup svim funkcionalnostima, dok **user** ima pristup isključivo svom profilu. Svi neovlašćeni pokušaji pristupa rezultuju odgovorom **HTTP 403**.

