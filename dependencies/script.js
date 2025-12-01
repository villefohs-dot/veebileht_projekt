/*
koodijupp päeva kalorivajaduse arvutamiseks
Kood käivitatakse, kui vorm ära saadetakse.

*/
document.addEventListener('DOMContentLoaded', function() {
  const vorm = document.getElementById('kalorivorm');
  
  if (vorm) {
    vorm.addEventListener('submit', function(e) {
      e.preventDefault(); //ei värskenda lehekülge vormi esitamisel.
      // väärtuste sisse lugemine
      const vanus = parseInt(document.getElementById('vanus').value);
      const kaal = parseFloat(document.getElementById('kaal').value);
      const pikkus = parseInt(document.getElementById('pikkus').value);
      const sugu = document.querySelector('input[name="sugu"]:checked').value;
      const aktiivsus = document.getElementById('aktiivsus').value;
      // https://en.wikipedia.org/wiki/Harris%E2%80%93Benedict_equation väärtuste järgi kalorivajaduse arvutamine
      let bmr;
      if (sugu === 'naine') {
        bmr = (9.247 * kaal) + (3.098 * pikkus) - (4.330 * vanus) + 447.593;
      } else {
        bmr = (13.397 * kaal) + (4.799 * pikkus) - (5.677 * vanus) + 88.362;
      }
      
      let korrutaja;
      if (aktiivsus === 'väike') {
        korrutaja = 1.2;
      } else if (aktiivsus === 'mõõdukas') {
        korrutaja = 1.55;
      } else {
        korrutaja = 1.9;
      }
      
      const päevaneEnergiavajadus = Math.round(bmr * korrutaja);
      // järgnev asendab id-ga 'tulemus' elemendi html-i sisu, ehk võimaldab tulemust kuvada.
      const tulemusElement = document.getElementById('tulemus');
      tulemusElement.innerHTML = `
        <h2>Sinu tulemus</h2>
        <p style="font-size: 1.3rem; font-weight: bold; color: #2d5016;">
          Sinu ligikaudne päevane energiavajadus on <span style="color: #4a7c2c;">${päevaneEnergiavajadus} kcal</span>.
        </p>
        <p>See on hinnanguline väärtus, mis aitab sul mõista, kui palju energiat su keha päevas vajab praeguse kehakaalu säilitamiseks.</p>
      `;
      
    });
  }
});