# TaskMaster - Piattaforma di Gestione Progetti in Angular

## Introduzione

**TaskMaster** è un'applicazione web sviluppata con **Angular 17** che consente agli utenti di gestire progetti e attività in modo efficiente. L'applicazione integra tutti i concetti fondamentali di Angular ed è strutturata seguendo le migliori pratiche di sviluppo.

## Struttura del Progetto

Il progetto è organizzato in moduli funzionali, ciascuno dedicato a una specifica area dell'applicazione:

- **Core Module**: Contiene servizi essenziali come l'autenticazione e l'HTTP.
- **Shared Module**: Include componenti, direttive e pipe riutilizzabili.
- **Features Module**: Contiene i moduli funzionali dell'applicazione (progetti, task, dashboard, ecc.).
- **Auth Module**: Gestisce l'autenticazione e l'autorizzazione.

## Architettura dell'Applicazione

```
src/
├── app/
│   ├── core/               // Servizi core e funzionalità essenziali
│   │   ├── auth/
│   │   ├── http/
│   │   ├── guards/
│   │   └── services/
│   ├── shared/             // Componenti condivisi
│   │   ├── components/
│   │   ├── directives/
│   │   └── pipes/
│   ├── features/           // Moduli funzionali
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── tasks/
│   │   └── user-profile/
│   ├── app-routing.module.ts
│   ├── app.component.ts
│   └── app.module.ts
├── assets/
└── environments/
```

## Implementazione delle Funzionalità

### 1. Autenticazione e Autorizzazione

- Registrazione e login utenti
- JWT (JSON Web Token) per la gestione delle sessioni
- Guards di autenticazione per proteggere le rotte
- Interceptor HTTP per aggiungere token alle richieste

### 2. Gestione Progetti

- CRUD completo per i progetti (creazione, lettura, aggiornamento, eliminazione)
- Categorizzazione dei progetti
- Dashboard con statistiche sui progetti
- Condivisione dei progetti con altri utenti

### 3. Gestione Task

- Creazione e gestione dei task all'interno dei progetti
- Stati dei task (da fare, in corso, completati)
- Prioritizzazione dei task
- Filtri e ricerca avanzata

### 4. UI e UX

- Design responsive con Angular Material
- Tema personalizzabile (chiaro/scuro)
- Animazioni di transizione tra le viste
- Feedback visivi per le azioni dell'utente

## Tecnologie e Concetti Angular Utilizzati

### TypeScript

- Interfacce per modelli di dati (Project, Task, User)
- Tipi personalizzati
- Enumerazioni per stati e categorie

### Componenti

- Smart/Container components per la logica
- Presentational components per l'UI
- OnPush change detection strategy
- Lifecycle hooks

### Direttive

- Direttive strutturali personalizzate
- Direttive di attributo per funzionalità UI

### Servizi e Dependency Injection

- Servizi per l'accesso ai dati
- Servizio di notifica
- Servizio di stato dell'applicazione
- Providers con scope appropriato

### Routing

- Routing modulare
- Route guards
- Lazy loading dei moduli
- Risoluzione dei dati prima del rendering

### Forms

- Reactive forms per input complessi
- Validatori personalizzati
- Form arrays per collezioni dinamiche

### HTTP Client

- Servizi di API
- Interceptors per token e gestione errori
- Retry automatico per richieste fallite
- Caching delle risposte

### Moduli

- Feature modules
- Shared module
- Lazy loading

### Pipe

- Pipe personalizzate per formattazione
- Pure e impure pipes

### Ottimizzazione

- Lazy loading
- OnPush change detection
- Memory leak prevention
- Assets ottimizzati

## Flusso dell'Applicazione

1. L'utente accede alla landing page e può registrarsi o accedere.
2. Dopo l'accesso, viene mostrata la dashboard con i progetti e le statistiche.
3. L'utente può creare nuovi progetti, aggiungere task e gestirli.
4. Le modifiche vengono sincronizzate con il backend tramite API REST.
5. L'utente può personalizzare il proprio profilo e le impostazioni dell'app.

---

**Realizzato da Valerio Bottari**
# taskman
