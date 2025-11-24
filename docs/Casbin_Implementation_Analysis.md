### Šta je Casbin?

Casbin je open-source biblioteka specijalizovana za rešavanje problema autorizacije, kontrole pristupa resursima u softverskim sistemima. Za razliku od tradicionalnih pristupa, gde su prava pristupa često hardkodovana u aplikacioni kod (što otežava održavanje i proširivanje), Casbin uvodi koncept model-policy arhitekture koji značajno povećava fleksibilnost i prilagodljivost sistema.

Casbin odvaja logiku u dva ključna dela:

1. **Model (model.conf)** – Konfiguracioni fajl koji opisuje pravila odlučivanja, tj. kako sistem donosi odluke o tome da li je zahtevani pristup dozvoljen. Model definiše koje sve elemente (subjekat, objekat, akciju) sistem uzima u obzir i kako ih međusobno poredi.
   
2. **Policy (policy.csv, baza ili neki drugi izvor)** – Sadrži konkretna pravila koja određuju ko ima pristup na koji resurs i koju operaciju. Pravila su nezavisna od implementacije aplikacije i mogu se lako menjati bez ponovnog build-ovanja softvera.

Proces odlučivanja u Casbin-u funkcioniše pomoću funkcije `Enforce()`, koja za dati zahtev proverava postojeća pravila prema zadanom modelu i donosi odluku da li je pristup dozvoljen ili odbijen.

Casbin podržava više različitih modela kontrole pristupa, uključujući:

- **RBAC (Role-Based Access Control)** – pristup na osnovu uloge korisnika,
- **ABAC (Attribute-Based Access Control)** – pristup na osnovu atributa subjekta i objekta,
- **ACL (Access Control List)** – klasična lista prava pristupa po korisnicima,
- **DAC (Discretionary Access Control)** – kontrola pristupa bazirana na diskreciji vlasnika resursa,
- **MAC (Mandatory Access Control)** – stroga kontrola uz jasno definisane sigurnosne politike.

Ovo omogućava da se Casbin koristi u različitim okruženjima, od jednostavnih aplikacija do veoma kompleksnih sistema.

Casbin pruža podršku za više programskih jezika, kao što su Java, Go, .NET, Python i drugi. Ovo omogućava njegovo lakše uvođenje u različite tipove aplikacija bez potrebe za pisanjem dodatnih konektora. Takođe omogućava rad sa više izvora podataka. 

Jedna od najvećih prednosti Casbin-a je separacija logike autorizacije koja je definisana u modelu i prava pristupa koja su definisana u policy-ju, što omogućava da kontrola pristupa bude bolje organizovana i menjana na dosta jednostavniji način.


## OSNOVNI ELEMENTI

U ovom delu opisaćemo osnovne elemente Casbin-a.

### Modeli kontrole podataka
Fokus će biti na RBAC i ABAC kontroli pristupa. Za svaki model ćemo opisati osnovnu strukturu `model.conf` i `policy.csv` fajlova, kao i njihove prednosti i mane.

#### ACL – Access Control List
ACL je najjednostavniji model. Svaki objekat (resurs) ima spisak korisnika i akcija koje su im dozvoljene. Nema uloga, nema atributa, samo eksplicitno dozvoljeni pristupi.

**Primer model.conf**:

```conf
[request_definition]
r=sub,obj,act
// Definicija zahteva, sub – ko šalje zahtev, obj – na šta želi da izvrši akciju, act - akcija koju želi da izvrši(čitanje, pisanje, brisanje...)
[policy_definition]
p = sub, obj, act
// Definiše strukturu pravila koja će biti korišćena za kontrolu pristupa, npr. u policy fajlu.
[policy_effect]
e = some(where (p.eft == allow))
// Opisuje kako se kombinuju rezultati više pravila, šta se dešava ako više pravila odgovara zahtevu? Značenje: Ako bar jedno pravilo dozvoljava pristup, zahtev je odobren.
e = !some(where(p.eft==deny))&& some(where(p.eft==allow))
// Postoji i allow-override. Ako postoje neka pravila koja dozvoljavaju, pristup je automatski odobren. Ako nema dozvola, proverava se da li ima zabrana.
e = some(where(p.eft==allow))|| !some(where(p.eft==deny))
[matchers]
m = r.sub == p.sub && r.obj == p.obj && r.act == p.act
// Definiše logiku kojom se upoređuje zahtev sa pravilima. Da bi zahtev bio odobren, subjekat, objekat i akcija moraju tačno odgovarati pravilu.
```
**Primer policy.csv**:

```csv
p, alice, file1, read
p, bob, file1, write
```
Alice može da čita fajl `file1`, dok Bob može da piše u `file1`.

**Prednosti i mane**:  
ACL je jednostavna za implementaciju, razumevanje i brzo odlučivanje jer su pravila eksplicitna.  
Mana je teško skaliranje; svaki novi korisnik mora imati svoja pravila. Postaje previše kompleksno i teško za održavanje kako broj korisnika i objekata raste. Performanse znatno opadaju.

### RBAC – Role-Based Access Control

RBAC model vezuje prava za uloge, a korisnike za uloge. Na taj način administracija postaje jednostavnija, menjamo prava na osnovu uloge a ne na osnovu pojedinačnog korisnika, što nam u startu govori da je efikasnije.

**Primer model.conf**:  
Jedina razlika u odnosu na model.conf kod ACL jeste to što sada uvodimo definiciju uloge, a samim tim i proveru uloge na kraju.

```conf
[request_definition]
r = sub, obj, act

[policy_definition]
p = sub, obj, act

[role_definition]
g = _, _
// Omogućava povezivanje korisnika sa ulogama (grupisanje).

[policy_effect]
e = some(where (p.eft == allow))

[matchers]
m = g(r.sub, p.sub) && r.obj == p.obj && r.act == p.act
// g(r.sub, p.sub) proverava da li korisnik pripada odgovarajućoj ulozi i na osnovu toga donosi odluke.
```
**Primer policy.csv**:  
Za razliku od policy fajla kod ACL, ovde imamo i definisanje uloga korisnika.

```csv
p, admin, data1, write
p, user, data1, read
g, alice, admin
g, bob, user
```
Alice ima ulogu admina i može da modifikuje `data1`, dok Bob, koji je user, može samo da čita.

### Prednosti i mane:

RBAC omogućava jednostavno dodavanje i uklanjanje korisnika iz uloga, što je od velike važnosti za kompleksne sisteme. Centralizovano upravljanje pravima. Prednosti Casbin hijerarhije jesu lakoća upravljanja (Prava se dodeljuju ulogama, a ne svakom korisniku), nasledjivanje prava (Viši nivoi automatski dobijaju prava nižih), fleksibilnost (Jednostavno dodavanje novih uloga i povezivanje).

**Mana**:  
Potrebna je dodatna logika za kompleksne hijerarhije uloga (iako Casbin podržava to kroz **role hierarchy**). U velikim sistemima je teško pratiti ko šta nasleđuje, postoji rizik od kružnih zavisnosti (može izazvati greške ako nisu pažljivo definisane, može izazvati beskonačnu petlju u proveri prava), nikada nije poželjno da sve naduloge nasleđuju sve dozvole nižih uloga. Ograničeno je za vrlo dinamična pravila (npr. pristup na osnovu vremena, lokacije...).

### ABAC – Attribute-Based Access Control

ABAC donosi odluke o pristupu na osnovu atributa korisnika, objekta i/ili konteksta (okruženja). Umesto “ko si?” ili “kojoj ulozi pripadaš?”, gleda se “koje karakteristike imaš?”.

**Primer model.conf**:

```conf
[request_definition]
r = sub, obj, act

[policy_definition]
p = sub_rule, obj_rule, act_rule

[policy_effect]
e = some(where (p.eft == allow))

[matchers]
m = eval(p.sub_rule) && eval(p.obj_rule) && r.act == p.act
```
Funkcija **eval()** omogućava evaluaciju izraza zasnovanih na atributima. Pravila se definišu kao uslovi koji moraju biti zadovoljeni.

***Primer policy.csv***:

```csv
p, r.sub.name == r.obj.owner, True, read
p, r.sub.department == "finance" && r.obj.type == "report", True,read
```
Prvo pravilo: Ako je korisnik vlasnik resursa (`r.sub.name == r.obj.owner`), može da ga čita.  
Drugo pravilo: Ako je korisnik iz finansijskog sektora i objekat je tipa `report`, može da ga čita.

### Prednosti i mane:

**Prednosti ABAC modela** su njegova ogromna fleksibilnost i granularity pravila. Pravila mogu uključivati gotovo bilo koji podatak (npr. vreme, lokaciju, status sesije...).

**Mana**:  
Komplikovanije pravljenje i održavanje politika. Potencijalno sporije odlučivanje kod velikog broja kompleksnih izraza, kao i veći rizik od grešaka u pravilima zbog složenosti.


# Enforceri i Adapteri

## Enforcer
Enforcer je glavni mehanizam odlučivanja u Casbin-u. Koristi se za donošenje odluka o pristupu na temelju definisanih model i policy fajlova. On učitava konfiguraciju modela (`model.conf`) i politiku (`policy.csv` ili baza).  
Funkcija `Enforce()` se koristi za proveru prava korisnika na određenom resursu sa određenom akcijom.

Primer:
```csharp
var enforcer = new Enforcer("model.conf", "policy.csv");
bool result = enforcer.Enforce("alice", "data1", "read");
```
U ovom primeru proveravamo da li Alice ima pravo da pročita `data1`. Ako pravila dozvoljavaju, rezultat je `true`, inače `false`.

## Adapter

Adapteri omogućavaju Casbinu da učitava i snima pravila sa različitih izvora podataka. Adapter ne utiče na donošenje odluka, već samo na način na koji se podaci čuvaju i učitavaju.

### Vrste adaptera:
- **FileAdapter**: Koristi fajl sistem za skladištenje politika, kao što su CSV fajlovi. Pogodan je za male sisteme, dok u velikim sistemima sa puno korisnika i politika nije od koristi.
- **DatabaseAdapter**: Koristi SQL baze podataka, kao što su MySQL, PostgreSQL ili SQL Server, za čuvanje politika. Pogodan je za sisteme sa velikim brojem korisnika. Nedostatak je što je potrebno održavanje baze podataka i dodatna konfiguracija.
- **NoSQL Adapteri**: Ovi adapteri koriste NoSQL baze kao što su MongoDB ili Redis za skladištenje politika. Nude veću fleksibilnost u skladištenju podataka, što ih čini pogodnim za dinamične sisteme. Može biti teže implementirati ih za specifične potrebe.

Adapteri omogućavaju Casbinu da bude fleksibilan u pogledu načina na koji se politike čuvaju i učitavaju, što omogućava upotrebu u različitim okruženjima, bilo da se koriste fajlovi ili baze podataka.

# Razlika između FileAdapter i DatabaseAdapter

## FileAdapter
FileAdapter koristi obične fajlove, kao što su CSV fajlovi, za čuvanje politika. Ovaj pristup je pogodan za manje projekte, testiranje i prototipe, jer je jednostavan za implementaciju i ne zahteva upotrebu baze podataka.  
Međutim, FileAdapter ima svoja ograničenja, kao što je nemogućnost dinamičkog ažuriranja politika u realnom vremenu. Takođe, može biti problematičan u distribuisanim sistemima, jer promena u jednom fajlu nije automatski reflektovana na svim instancama sistema.

## DatabaseAdapter
DatabaseAdapter, s druge strane, koristi baze podataka (npr. MySQL, PostgreSQL, SQL Server) za skladištenje politika. Ovo je pogodno za produkcijske sisteme koji imaju više instanci aplikacija, jer omogućava centralizovano upravljanje pravilima.  
Prednosti uključuju mogućnost dinamičkih promena pravila bez potrebe za restartovanjem sistema, kao i lakšu sinhronizaciju pravila na više servera, što poboljšava skalabilnost sistema. Međutim, DatabaseAdapter zahteva dodatno inicijalno podešavanje i nadzor baze podataka kako bi se obezbedila pouzdana i sigurna primena.

## Glavna razlika
Glavna razlika između ova dva adaptera leži u tome što **FileAdapter** ima jednostavnu implementaciju, ali nije pogodan za velike sisteme koji zahtevaju česta ažuriranja pravila, dok **DatabaseAdapter** omogućava veću fleksibilnost i skalabilnost, ali sa većim zahtevima u pogledu podešavanja i održavanja.

# Prednosti i mane primene Casbin-a

## Prednosti Casbin-a:
• **Model-policy razdvajanje**: Omogućava fleksibilne promene pravila bez potrebe za promenom aplikacije, što olakšava prilagođavanje novim poslovnim zahtevima.  
• **Podrška za standarde**: Casbin nudi različite modele kontrole pristupa, omogućavajući firmama da primene odgovarajuće politike za različite situacije.  
• **Podrška za različite izvore podataka**: Čini ga fleksibilnijim u pogledu infrastrukture.  
• **Multi-language podrška**: Može se integrisati u različite tehnologije, što omogućava upotrebu u raznim aplikacijama, bez obzira na tehnologiju koja se koristi.  
• **Ekstenzije**: Casbin podržava dodatke kao što su watcheri, role manager-i i sinhronizacija instanci, koji omogućavaju veću fleksibilnost u primeni politika.  
• **Aktivna zajednica i brz razvoj**: Ima veliku i aktivnu zajednicu koja konstantno unapređuje biblioteku, što omogućava firmama da koriste najnovije funkcionalnosti.  

## Mane Casbin-a:
• **Veća složenost kod složenih politika**: Modeli poput ABAC mogu postati složeni u implementaciji, jer zahtevaju detaljan opis atributa i pravila.  
• **Nema kompletan UI out-of-box**: Casbin nema potpuno razvijen grafički interfejs za upravljanje politikama, pa je potrebna dodatna aplikacija za vizuelno upravljanje pravilima.  
• **Ručna migracija politika**: Kada se model promeni, migracija postojećih politika može biti zahtevna i zahteva manuelnu intervenciju.  
• **Potencijalni problemi sa performansama**: Kod velikog broja pravila, Casbin može imati problem sa performansama ako se ne koristi odgovarajući cache za optimizaciju pristupa.  

# Casbin.NET vs ASP.NET Core autorizacija

Kada govorimo o sistemima za kontrolu pristupa u aplikacijama, najčešće razmatramo dve stvari:
kako se pravila definišu i koliko su ta pravila fleksibilna za menjanje. U ovom tekstu predočićemo
dve opcije: ugrađeni sistem autorizacije koji nudi ASP.NET Core i biblioteku Casbin.NET koja
omogućava napredniju kontrolu pristupa.

## 1. Model

ASP.NET Core koristi policy-based model, što znači da pravila pristupa korisnicima definišemo u
kodu, najčešće koristeći oznake kao što je [Authorize]. Na primer, možemo reći da samo
korisnici sa ulogom "admin" imaju pristup nekom delu aplikacije, ali to se piše direktno u kodu.
Ovaj model je vezan za aplikaciju i ne može se lako menjati bez ponovnog menjanja koda. Primer:

```csharp
[Authorize(Roles="admin")]
public IActionResult GetUsers(){...}
```

Sa druge strane, Casbin koristi takozvani model-based pristup. Ovde se pravila pišu u posebnom model fajlu (`model.conf`) koji definiše kako autorizacija funkcioniše. Taj model može opisivati razne logike – da li korisnik ima neku ulogu, pravila pristupa zasnovana na atributima kao što su vreme ili lokacija. Dakle, Casbin razdvaja pravila i logiku pristupa od samog koda aplikacije.

## 2. Promena Pravila

Kod ASP.NET Core sistema, ako želiš da izmeniš neko pravilo – na primer da dodaš novu dozvolu korisniku, moraš da izmeniš kod aplikacije i ponovo je pokreneš. To je zato što su pravila „ugrađena“ u sam kod. 

Casbin omogućava da ta pravila žive van aplikacije, u fajlu ili bazi. To znači da možeš da menjaš pravila dok aplikacija radi, bez gašenja, bez ponovne kompilacije. Na primer, admin može iz nekog UI-ja dodati novo pravilo, i to pravilo odmah stupa na snagu.

## 3. Uloge i Dozvole

ASP.NET Core ima osnovnu podršku za korisničke uloge (roles), možemo reći da neko ima ulogu "user" ili "admin" i na osnovu toga odobriti pristup. Međutim, ovaj sistem nije napravljen za kompleksne hijerarhije, dodeljivanje više rola, ni za naprednu logiku kontrole pristupa.

Casbin nudi prošireni model RBAC, koji omogućava uloge koje nasleđuju druge uloge, mogućnost dodeljivanja uloga po domenima (npr. korisnik je "menadžer" u jednoj organizaciji, ali "zaposleni" u drugoj), i čak podršku za ABAC – kontrolu zasnovanu na atributima korisnika ili resursa. Ukratko, Casbin omogućava izuzetno detaljnu i fleksibilnu kontrolu pristupa.

## 4. Fleksibilnost

Autorizacija u ASP.NET Core je dobra za jednostavne sisteme. Ali kada aplikacija raste, i kada imaš više nivoa pristupa, resurse koji zavise od konteksta, ili pravila koja se često menjaju, ASP.NET Core brzo postane ograničenje.

Casbin je mnogo fleksibilniji, dozvoljava ti da opišeš bilo koju logiku pristupa, koristiš više izvora pravila i menjaš pravila u hodu. Praktično možeš da konfigurišeš sve – od jednostavne uloge do složenih pravila sa više uslova.

## 5. Konfigurabilnost

Kod ASP.NET Core-a, promena pravila znači da moraš ponovo menjati kod. Ako se pravila često menjaju, to postaje naporno i rizično.

Kod Casbin-a, pravila su u fajlu ili bazi. Možeš da dodaš ili ukloniš pravilo dok aplikacija radi, čak i putem posebnog API-ja koji sam možeš da napraviš. To znači da tim koji upravlja aplikacijom ne mora da zna programiranje da bi menjao ko ima pristup čemu.

## 6. Integracija

ASP.NET Core dolazi sa „ugrađenom“ autorizacijom. Casbin zahteva dodatnu konfiguraciju: moraš da dodaš biblioteku, napišeš model fajl i povežeš pravila iz fajla ili baze. Međutim, ta postavka se višestruko isplati ako želiš naprednu i lako izmenjivu kontrolu pristupa.

## 7. Kada koristiti?

- Ako praviš jednostavnu aplikaciju i nemaš česte izmene pravila, ASP.NET Core autorizacija će biti sasvim dovoljna.
- Ako praviš ozbiljniju aplikaciju sa mnogo korisnika, kompleksnim pravilima, pravima koja zavise od organizacione strukture, vremenskih uslova ili želiš da admin može menjati pravila bez pomoći programera, tada je Casbin.NET pravo rešenje. On razdvaja pravila od koda i omogućava potpunu fleksibilnost, što je danas veoma važno u modernim softverskim rešenjima.

