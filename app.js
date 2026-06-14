let currentInvoiceNo = "";
function addProduct() {

if(document.querySelectorAll('.product').length >= 6){
alert('الحد الأقصى 6 منتجات');
return;
}

let div = document.createElement("div");

div.className = "product";

div.innerHTML = `

<hr>

<input type="text"
class="productName"
placeholder="اسم المنتج">

<input type="text"
class="productBrand"
placeholder="الماركة">

<input type="text"
class="productImage"
placeholder="رابط الصورة">

<input type="number"
class="productPrice"
placeholder="السعر بالدينار العراقي">

<input type="text"
class="productSize"
placeholder="القياس">

<input type="number"
class="productQty"
value="1"
placeholder="العدد">

<button type="button"
class="deleteBtn"
onclick="deleteProduct(this)">
🗑 حذف المنتج
</button>

`;

document.getElementById("products")
.appendChild(div);

}

addProduct();

function createInvoice() {
if (currentInvoiceNo) {
  updateInvoice();
  return;
}
const logoSrc =
document.querySelector('.logo').src; 
let customerName =
    document.getElementById("customerName").value;

    let phone =
    document.getElementById("phone").value;

    let governorate =
    document.getElementById("governorate").value;

    let address =
    document.getElementById("address").value;
let delivery =
Number(document.getElementById("deliveryType").value);

    let products =
    document.querySelectorAll(".product");

    let html = "";
    let imagesHtml = "";

    let total = 0;

    products.forEach((p, index) => {

        let name =
        p.querySelector(".productName").value;

        let brand =
        p.querySelector(".productBrand").value;

        let image =
        p.querySelector(".productImage").value;

        let price =
        Number(p.querySelector(".productPrice").value);

        let size =
        p.querySelector(".productSize").value;

        let qty =
        Number(p.querySelector(".productQty").value);

        total += price * qty;

        html += `
<tr>
    <td>${index + 1}</td>
    <td>${name}</td>
    <td>${brand}</td>
    <td>${size}</td>
    <td>${qty}</td>
    <td>${price.toLocaleString()}</td>
    <td>${(price * qty).toLocaleString()}</td>
</tr>
`;

        imagesHtml += `
<div style="
width:130px;
display:inline-block;
text-align:center;
margin:8px;
padding:8px;
border:1px solid #ddd;
border-radius:10px;
background:#fff;
">

    <h3>${index + 1}</h3>

    <img src="${image}"
    style="
    width:90px;
    height:110px;
    object-fit:cover;
    ">

</div>
`;
    });

    let finalTotal = total + delivery;

    const invoiceNo =
"NA-" + Date.now().toString().slice(-6);

    const now = new Date();

    const dateText =
    now.toLocaleDateString("en-GB");
const productDetails = [];

products.forEach((p) => {

  productDetails.push({
    name: p.querySelector(".productName").value,
    brand: p.querySelector(".productBrand").value,
    image: p.querySelector(".productImage").value,
    price: p.querySelector(".productPrice").value,
    size: p.querySelector(".productSize").value,
    qty: p.querySelector(".productQty").value
  });

});
const invoiceData = {
  invoiceNo: invoiceNo,
  date: dateText,
  customer: customerName,
  phone: phone,
  governorate: governorate,
  address: address,
  products: products.length,
  total: finalTotal,
  productDetails: JSON.stringify(productDetails)
};

fetch("https://script.google.com/macros/s/AKfycbzN_Tf75qrrzae2Qe4QES9lYX1jxZOABZWo-xIdPs3lZTY4acIc1kbvvn_sLn8cUfOaPQ/exec", {
  method: "POST",
  body: JSON.stringify(invoiceData)
})
.then(res => res.text())
.then(msg => console.log(msg))
.catch(err => console.error(err));

    let win = window.open("", "_blank");

    win.document.write(`
    <html dir="rtl">

    <head>

    <title>فاتورة M Store</title>

    <style>

   body{
font-family:Tahoma;
padding:20px;
background:#f5f7ff;
}

#invoicePreview{
max-width:1000px;
margin:auto;
background:white;
padding:25px;
border:4px solid #0d6efd;
border-radius:20px;
box-shadow:0 0 20px rgba(0,0,0,.15);
}

    .logo{
        width:110px;
        display:block;
        margin:auto;
    }

    h1,h2,h3,h4{
        text-align:center;
    }

    table{
        width:100%;
        border-collapse:collapse;
        margin-top:20px;
    th{
background:#0d6efd;
color:white;
}
    }

    td,th{
        border:1px solid #ccc;
        padding:10px;
        text-align:center;
    }

    .total{
    background:#fff;
    color:#000;
    padding:15px;
    margin-top:10px 0;
    border:1px solid #d9d9d9;
    border-radius:12px;
    text-align:center;
}

.total h3{
    color:#333;
    font-size:18px;
    margin-bottom:5px 0;
}

.total h2{
    color:#000;
    font-size:28px;
    font-weight:bold;
    margin:5px 0;
}

    </style>

    </head>

    <body>
<div id="invoicePreview">

    <img src="logo.png" class="logo">

    <h3>${invoiceNo}</h3>

    <h4>${dateText}</h4>

    <h2>فاتورة M Store</h2>

    <p><b>اسم العميل:</b> ${customerName}</p>

    <p><b>الهاتف:</b> ${phone}</p>

    <p><b>المحافظة:</b> ${governorate}</p>

    <p><b>العنوان:</b> ${address}</p>

    <table>

    <tr>
    <th>#</th>
    <th>اسم المنتج</th>
    <th>الماركة</th>
    <th>القياس</th>
    <th>العدد</th>
    <th>السعر</th>
    <th>الإجمالي</th>
</tr>

    ${html}

    </table>


  <div class="total">

    <h3>
    التوصيل:
    ${delivery === 0 ? "مجاني" : "5,000 د.ع"}
    </h3>

    <h2>
    إجمالي المبلغ:
    ${finalTotal.toLocaleString()}
    د.ع
    </h2>

    <h3 style="
    text-align:center;
    color:#000;
    margin-top:10px;
    ">
    شكراً لتسوقكم من M Store
    </h3>

</div>

<div style="
text-align:center;
margin-top:10px;
">
    ${imagesHtml}
</div>

</div>

<script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>

<script>

function saveInvoiceAsImage(){

const invoice =
document.getElementById('invoicePreview');

html2canvas(invoice,{
scale:2,
useCORS:true
}).then(canvas=>{

const link =
document.createElement('a');

link.download =
'${invoiceNo}.jpg';

link.href =
canvas.toDataURL('image/jpeg',1.0);

link.click();

});

}

</script>

</body>

    </html>
    `);

    win.document.close();
}
async function loadInvoice() {

  const invoiceNo =
    document.getElementById("searchInvoiceNo").value;

  if (!invoiceNo) {
    alert("أدخل رقم الفاتورة");
    return;
  }

  const response = await fetch(
    "https://script.google.com/macros/s/AKfycbzN_Tf75qrrzae2Qe4QES9lYX1jxZOABZWo-xIdPs3lZTY4acIc1kbvvn_sLn8cUfOaPQ/exec?invoiceNo=" +
    encodeURIComponent(invoiceNo)
  );

  const data = await response.json();

if (!data) {
  alert("الفاتورة غير موجودة");
  return;
}

currentInvoiceNo = data.invoiceNo || "";document.getElementById("mainBtn").innerText =
"تحديث الفاتورة";document.getElementById("deleteInvoiceBtn").style.display = "inline-block";

  document.getElementById("customerName").value =
    data.customer || "";

  document.getElementById("phone").value =
    data.phone || "";

  document.getElementById("governorate").value =
    data.governorate || "";

document.getElementById("address").value =
  data.address || "";

// حذف المنتجات الحالية
document.getElementById("products").innerHTML = "";

// قراءة المنتجات من Product Details
const productsData =
JSON.parse(data.productDetails || "[]");

// إنشاء المنتجات من جديد
productsData.forEach(product => {

  addProduct();

  const items =
  document.querySelectorAll(".product");

  const last =
  items[items.length - 1];

  last.querySelector(".productName").value =
    product.name || "";

  last.querySelector(".productBrand").value =
    product.brand || "";

  last.querySelector(".productImage").value =
    product.image || "";

  last.querySelector(".productPrice").value =
    product.price || "";

  last.querySelector(".productSize").value =
    product.size || "";

  last.querySelector(".productQty").value =
    product.qty || "";
});

alert("تم استرجاع بيانات العميل");

  alert("تم استرجاع بيانات العميل");
}
async function updateInvoice() {

  if (!currentInvoiceNo) {
    alert("قم باسترجاع الفاتورة أولاً");
    return;
  }

  const customerName =
    document.getElementById("customerName").value;

  const phone =
    document.getElementById("phone").value;

  const governorate =
    document.getElementById("governorate").value;

  const address =
    document.getElementById("address").value;

  const products =
    document.querySelectorAll(".product");

  const productDetails = [];

  let total = 0;

  products.forEach((p) => {

    const price =
      Number(p.querySelector(".productPrice").value);

    const qty =
      Number(p.querySelector(".productQty").value);

    total += price * qty;

    productDetails.push({
      name: p.querySelector(".productName").value,
      brand: p.querySelector(".productBrand").value,
      image: p.querySelector(".productImage").value,
      price: price,
      size: p.querySelector(".productSize").value,
      qty: qty
    });

  });

  const updateData = {
    action: "update",
    invoiceNo: currentInvoiceNo,
    date: new Date().toLocaleDateString("en-GB"),
    customer: customerName,
    phone: phone,
    governorate: governorate,
    address: address,
    products: products.length,
    total: total,
    productDetails: JSON.stringify(productDetails)
  };

  const response = await fetch(
    "https://script.google.com/macros/s/AKfycbzN_Tf75qrrzae2Qe4QES9lYX1jxZOABZWo-xIdPs3lZTY4acIc1kbvvn_sLn8cUfOaPQ/exec",
    {
      method: "POST",
      body: JSON.stringify(updateData)
    }
  );

 const result = await response.text();

if (result === "UPDATED") {

    alert("تم تحديث الفاتورة بنجاح");

    currentInvoiceNo = "";

    document.getElementById("mainBtn").innerText =
        "إنشاء الفاتورة";

} else {

    alert("تعذر تحديث الفاتورة");

}

alert("تم تجهيز التحديث");
}
async function deleteProduct(btn) {

  if (!confirm("هل تريد حذف هذا المنتج؟")) return;

  btn.parentElement.remove();

  // إذا كانت فاتورة مسترجعة يتم تحديث الخزن مباشرة
  if (currentInvoiceNo) {

    const products =
      document.querySelectorAll(".product");

    const productDetails = [];

    let total = 0;

    products.forEach((p) => {

      const price =
        Number(p.querySelector(".productPrice").value);

      const qty =
        Number(p.querySelector(".productQty").value);

      total += price * qty;

      productDetails.push({
        name: p.querySelector(".productName").value,
        brand: p.querySelector(".productBrand").value,
        image: p.querySelector(".productImage").value,
        price: price,
        size: p.querySelector(".productSize").value,
        qty: qty
      });

    });

    const updateData = {
      action: "update",
      invoiceNo: currentInvoiceNo,
      date: new Date().toLocaleDateString("en-GB"),
      customer: document.getElementById("customerName").value,
      phone: document.getElementById("phone").value,
      governorate: document.getElementById("governorate").value,
      address: document.getElementById("address").value,
      products: products.length,
      total: total,
      productDetails: JSON.stringify(productDetails)
    };

    await fetch(
      "https://script.google.com/macros/s/AKfycbzN_Tf75qrrzae2Qe4QES9lYX1jxZOABZWo-xIdPs3lZTY4acIc1kbvvn_sLn8cUfOaPQ/exec",
      {
        method: "POST",
        body: JSON.stringify(updateData)
      }
    );

    alert("تم حذف المنتج وتحديث الفاتورة");
  }
}
async function deleteInvoice() {

  if (!currentInvoiceNo) {
    alert("قم باسترجاع الفاتورة أولاً");
    return;
  }

  if (!confirm("هل أنت متأكد من حذف الفاتورة نهائياً؟")) {
    return;
  }

  const response = await fetch(
    "https://script.google.com/macros/s/AKfycbzN_Tf75qrrzae2Qe4QES9lYX1jxZOABZWo-xIdPs3lZTY4acIc1kbvvn_sLn8cUfOaPQ/exec",
    {
      method: "POST",
      body: JSON.stringify({
        action: "deleteInvoice",
        invoiceNo: currentInvoiceNo
      })
    }
  );

  const result = await response.text();

  if (result === "DELETED") {

    alert("تم حذف الفاتورة");

    currentInvoiceNo = "";

    document.getElementById("customerName").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("governorate").value = "";
    document.getElementById("address").value = "";

    document.getElementById("products").innerHTML = "";

    addProduct();

    document.getElementById("mainBtn").innerText =
      "إنشاء الفاتورة";

    document.getElementById("deleteInvoiceBtn").style.display =
      "none";
  } else {

    alert("فشل حذف الفاتورة");
  }
}