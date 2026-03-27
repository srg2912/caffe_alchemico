# Caffè Alchemico

![Caffè Alchemico](./img/menu-coffee.png)

> Un progetto frontend dimostrativo per competenze base di sviluppo web

---

## 📋 Scopo del Progetto

Questo repository contiene un **sito web statico** sviluppato come esercizio accademico per dimostrare competenze fondamentali in:

- **HTML5** – Struttura semantica e accessibilità
- **CSS3** – Layout responsive, Flexbox, CSS Grid, variabili CSS
- **JavaScript** – Manipolazione DOM, eventi, validazione form

⚠️ **Nota:** Il progetto è puramente dimostrativo. Non include backend né funzionalità server-side. Il form di prenotazione simula l'invio dati lato client.

---

## 🗂️ Struttura del Progetto

```
caffe-alchemico/
├── index.html              # Homepage
├── storia.html             # Pagina "La Nostra Storia"
├── menu.html               # Menù con filtri JS
├── eventi.html             # Eventi e attività
├── prenota.html            # Form prenotazione
├── css/
│   └── style.css           # Stile unico, design system
├── js/
│   └── app.js              # Interattività e filtri
└── img/                    # Asset visivi (da aggiungere)
    ├── about-main.jpg
    ├── menu-coffee.jpg
```

---

## 🎨 Caratteristiche Implementate

| Tecnologia | Implementazione |
|------------|-----------------|
| **HTML** | Semantic tags, form validation nativa, struttura accessibile |
| **CSS** | Variabili CSS, Grid e Flexbox, media queries mobile-first, transizioni |
| **JS** | Filtri categoria menù, toggle mobile menu, validazione form, smooth scroll |

---

## 🚀 Come Visualizzare

1. Clona il repository:
   ```bash
   git clone https://github.com/tuousername/caffe-alchemico.git
   ```

2. Apri `index.html` in un browser moderno, oppure usa un server locale:
   ```bash
   # Esempio con Python
   python -m http.server 8000
   
   # O con Node.js
   npx serve .
   ```

3. Naviga tra le pagine tramite il menu principale.

---

## 📝 Albero di Navigazione

```
Home
├── La Nostra Storia
├── Menù Stagionale
├── Eventi & Incontri
└── Prenota un Tavolo
```

---

## 🎯 Obiettivi Didattici

- Creare un **design system coerente** (palette, tipografia, spaziature)
- Sviluppare layout **responsive** senza framework CSS
- Implementare **interattività base** con vanilla JavaScript
- Gestire **navigazione multi-pagina** statica
- Simulare **flusso utente** completo (browsing → prenotazione)

---

## 📄 Licenza

MIT Progetto didattico – libero utilizzo per scopi educativi.

```
