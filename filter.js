let inp = document.querySelector(".inputFootballClub");
let div = document.querySelector(".information");

let API_URL = "https://6952f1f0a319a928023a5969.mockapi.io/api/v1/Football";

inp.addEventListener("input", () => {
  let query = inp.value.trim();

  if (query.length === 0) {
    div.innerHTML = ""; 
    return;
  }

  fetch(API_URL)
    .then(response => {
      return response.json();
    })
    .then(data => {
      console.log("API-dən gələn data:", data);
      
      let result = data.find(item => 
        item.ClubName && item.ClubName.toLowerCase().includes(query.toLowerCase())
      );
      
      if (result) {
        div.innerHTML = `
          <div style="padding: 20px; color: white; font-family: Arial, sans-serif;">
            <h2 style="margin: 0 0 20px 0; border-bottom: 2px solid white; padding-bottom: 10px;">
              ${result.ClubName}
            </h2>
            <div style="line-height: 1.8;">
              ${Object.keys(result).map(key => {
                if (key !== 'ClubName' && key !== 'id') {
                  return `<p style="margin: 8px 0;"><strong>${key}:</strong> ${result[key]}</p>`;
                }
                return '';
              }).join('')}
            </div>
          </div>
        `;
      } else {
        div.innerHTML = `
          <div style="padding: 20px; color: white; text-align: center; font-family: Arial, sans-serif;">
            <p>Heç bir nəticə tapılmadı</p>
          </div>
        `;
      }
    })
    .catch(error => {
      console.error("Xəta baş verdi:", error);
      div.innerHTML = `
        <div style="padding: 20px; color: white; text-align: center; font-family: Arial, sans-serif;">
          <p>Xəta baş verdi. Yenidən cəhd edin.</p>
        </div>
      `;
    });
});