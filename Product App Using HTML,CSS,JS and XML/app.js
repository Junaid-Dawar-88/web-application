document.getElementById("File").addEventListener("change", handleFileUpload);

const tableBody = document.getElementById("productTable");
let productData = [];

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    const xmlText = e.target.result;
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "text/xml");
    const products = xmlDoc.getElementsByTagName("product");

    tableBody.innerHTML = "";
    productData = [];

    for (let i = 0; i < products.length; i++) {
      const p = products[i];

      const product = {
        category: p.getElementsByTagName("category")[0]?.textContent || "",
        code: p.getElementsByTagName("code")[0]?.textContent || "",
        name: p.getElementsByTagName("name")[0]?.textContent || "",
        description: p.getElementsByTagName("description")[0]?.textContent || "",
        quantity: p.getElementsByTagName("quantity")[0]?.textContent || "",
        unitPrice: p.getElementsByTagName("unitPrice")[0]?.textContent || "",
      };

      productData.push(product);
    }

    renderTable(productData);
  };

  reader.readAsText(file);
}

function renderTable(data) {
  tableBody.innerHTML = "";
  data.forEach((item) => {
    const row = `
      <tr>
        <td>${item.category}</td>
        <td>${item.code}</td>
        <td>${item.name}</td>
        <td>${item.description}</td>
        <td>${item.quantity}</td>
        <td>${item.unitPrice}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

const searchCode = document.getElementById("searchCode");
const searchBtn = document.getElementById("searchBtn");

function searchItem() {
  const query = searchCode.value.trim().toLowerCase();
  if (!query) {
    renderTable(productData);
    return;
  }

  const filtered = productData.filter((item) =>
    item.code.toLowerCase().includes(query)
  );
  renderTable(filtered);
}

 const empty = document.querySelector('.no-Item')

 searchBtn.addEventListener("click", () => {
  const query = searchCode.value.trim().toLowerCase();

  
  const filtered = productData.filter(p => p.code.toLowerCase().includes(query));

  if (filtered.length === 0) {
    empty.style.display = 'block'; 
  } else {
    renderTable(filtered);
    empty.style.display = 'none';
  }
});