* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}


:root {
  --black: #000000;
  --gold: #d4af37;
  --gold-light: #f5d76e;
  --dark: #0b0b0b;
  --gray: #1a1a1a;
  --white: #ffffff;
}


body {
  min-height: 100vh;

  background:
    radial-gradient(
      circle at top,
      #17120a 0%,
      #050505 45%,
      #000000 100%
    );

  color: var(--gold);

  font-family:
    Arial,
    Helvetica,
    sans-serif;

  line-height: 1.5;
}


/* HEADER */

.header {
  width: 100%;

  padding: 35px 20px;

  text-align: center;

  border-bottom:
    1px solid rgba(212, 175, 55, 0.3);

  background: #000;
}


.brand h1 {
  font-size: clamp(40px, 8vw, 75px);

  letter-spacing: 4px;

  color: var(--gold);

  text-shadow:
    0 0 10px rgba(212, 175, 55, 0.4),
    0 0 30px rgba(212, 175, 55, 0.2);
}


.brand p {
  margin-top: 5px;

  font-size: 14px;

  letter-spacing: 6px;

  font-weight: bold;
}


/* MAIN */

.container {
  width: min(1100px, 92%);

  margin: 0 auto;

  padding: 50px 0;
}


/* HERO */

.hero {
  text-align: center;

  max-width: 750px;

  margin:
    0 auto
    50px;
}


.hero h2 {
  font-size: clamp(28px, 5vw, 45px);

  margin-bottom: 15px;
}


.hero p {
  color: #d9c98d;

  font-size: 17px;
}


/* CARDS */

.card {
  background:
    linear-gradient(
      145deg,
      #111111,
      #050505
    );

  border:
    1px solid rgba(212, 175, 55, 0.35);

  border-radius: 18px;

  padding: 30px;

  margin-bottom: 30px;

  box-shadow:
    0 10px 40px rgba(0, 0, 0, 0.5);
}


.card h2 {
  margin-bottom: 8px;

  font-size: 28px;
}


.card > p {
  color: #b9a866;
}


/* FORM */

.form-group {
  margin-top: 20px;
}


label {
  display: block;

  margin-bottom: 8px;

  font-weight: bold;
}


input[type="text"],
input[type="email"],
input[type="tel"],
input[type="search"] {
  width: 100%;

  padding: 15px;

  background: #000;

  border:
    1px solid
    rgba(212, 175, 55, 0.5);

  border-radius: 9px;

  color: var(--gold);

  font-size: 16px;

  outline: none;

  transition: 0.2s ease;
}


input:focus {
  border-color: var(--gold-light);

  box-shadow:
    0 0 10px rgba(212, 175, 55, 0.3);
}


input::placeholder {
  color: #665b38;
}


/* CONSENT */

.consent {
  display: flex;

  gap: 10px;

  align-items: flex-start;

  margin:
    25px 0;

  color: #b9a866;

  font-size: 14px;
}


.consent input {
  width: 18px;
  height: 18px;

  accent-color: var(--gold);

  flex-shrink: 0;
}


/* BUTTONS */

button {
  cursor: pointer;

  font-family: inherit;

  font-weight: bold;
}


.primary-button,
.secondary-button,
.delete-button {
  background: #000;

  color: var(--gold);

  border:
    1px solid
    var(--gold);

  border-radius: 8px;

  padding: 13px 22px;

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background 0.15s ease;
}


/* CLICK GLOW */

.glow-button:active,
.glow-button.clicked {
  background: #080808;

  box-shadow:
    0 0 8px var(--gold),
    0 0 20px var(--gold),
    0 0 45px rgba(212, 175, 55, 0.8);

  transform: scale(0.96);
}


.primary-button {
  width: 100%;

  padding: 16px;

  font-size: 17px;

  letter-spacing: 2px;
}


.primary-button:hover,
.secondary-button:hover {
  box-shadow:
    0 0 10px rgba(212, 175, 55, 0.5);
}


/* MESSAGE */

.message {
  margin-top: 15px;

  text-align: center;

  font-weight: bold;
}


.message.success {
  color: #d4af37;
}


.message.error {
  color: #ff5555;
}


/* STATS */

.stats {
  display: grid;

  grid-template-columns:
    repeat(2, 1fr);

  gap: 20px;

  margin-bottom: 30px;
}


.stat-card {
  padding: 30px;

  text-align: center;

  background: #050505;

  border:
    1px solid
    rgba(212, 175, 55, 0.35);

  border-radius: 15px;
}


.stat-card span {
  display: block;

  font-size: clamp(25px, 5vw, 42px);

  font-weight: bold;

  color: var(--gold);
}


.stat-card p {
  margin-top: 5px;

  color: #a99552;
}


/* RECORDS */

.records-header {
  display: flex;

  justify-content: space-between;

  align-items: center;

  gap: 20px;

  margin-bottom: 20px;
}


.search {
  margin-bottom: 20px;
}


/* TABLE */

.table-wrapper {
  width: 100%;

  overflow-x: auto;
}


table {
  width: 100%;

  border-collapse: collapse;

  min-width: 750px;
}


th,
td {
  padding: 14px;

  text-align: left;

  border-bottom:
    1px solid
    rgba(212, 175, 55, 0.15);
}


th {
  color: var(--gold-light);

  background: #000;
}


td {
  color: #d5c687;
}


.delete-button {
  padding: 7px 12px;

  border-color: #8f2626;

  color: #ff6b6b;
}


.delete-button:hover {
  box-shadow:
    0 0 12px
    rgba(255, 50, 50, 0.5);
}


.empty-message {
  text-align: center;

  padding: 25px;

  color: #806f38;
}


/* FOOTER */

footer {
  text-align: center;

  padding: 30px;

  border-top:
    1px solid
    rgba(212, 175, 55, 0.2);

  color: #806f38;
}


/* MOBILE */

@media (max-width: 650px) {

  .container {
    padding-top: 30px;
  }

  .card {
    padding: 20px;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .records-header {
    flex-direction: column;

    align-items: stretch;
  }

  .secondary-button {
    width: 100%;
  }

}