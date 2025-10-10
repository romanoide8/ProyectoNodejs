const argArranque = process.argv.slice(2);
const accion = argArranque[0].toUpperCase();
const itemAInteractuar = argArranque[1];
const nameNewProduct = argArranque[2];
const priceNewProduct = argArranque[3];
const categoryNewProduct = argArranque[4];
const originalWebsite = "https://fakestoreapi.com/";
const websiteToFetch = originalWebsite + itemAInteractuar;
const infProduct = {
  title: nameNewProduct,
  price: priceNewProduct,
  category: categoryNewProduct,
};

/* console.log(argArranque);
console.log(argArranque[0]);
console.log(accion);
console.log(argArranque[1]);
console.log(argArranque[2]);
console.log(argArranque[3]);
console.log(argArranque[4]);
console.log(websiteToFetch); */

switch (accion) {
  case "GET":
    const listProduct = await getProduct();
    console.log(listProduct);
    break;
  case "POST":
    const newProduct = await postProduct(infProduct);
    console.log(newProduct);
    break;

  case "DELETE":
    const removeProduct = await deleteProduct();
    console.log(removeProduct);
    break;
}

async function getProduct() {
  try {
    const response = await fetch(websiteToFetch);
    return await response.json();
  } catch (error) {
    console.error("Erorrrr " + error.message);
  }
}

async function postProduct(datos) {
  try {
    const response = await fetch(websiteToFetch, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datos),
    });
    return await response.json();
  } catch (error) {
    console.error("Erorrrr " + error.message);
  }
}

async function deleteProduct() {
  try {
    const response = await fetch(websiteToFetch, {
      method: "DELETE",
    });
    return await response.json();
  } catch (error) {
    console.error("Erorrrr " + error.message);
  }
}
