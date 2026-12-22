'use server'

import { revalidateTag } from "next/cache";

export async function deleteWishItem(id: string){
  // Allow only expected identifier characters to prevent path manipulation.
  if (!/^[A-Za-z0-9_-]+$/.test(id)) {
    throw new Error("Invalid wishlist item id");
  }

  const url = new URL("https://electronic-website-backend.onrender.com/api/wishlist/");
  url.pathname += encodeURIComponent(id);

  await fetch(url.toString(), {
    method: "DELETE",
  });
}


// import { redirect } from 'next/navigation'

// export async function sortCars(formData: string) {
//   switch (formData) {
//     case "defaultSort":
//       redirect("/cars");
//       break;
//     case "newestSort":
//       redirect("/cars?sort=newestCars");
//       break;
    
//     case "oldestSort":
//       redirect("/cars?sort=oldestCars");
//       break;

//     case "lowestPriceSort":
//       redirect("/cars?sort=lowestPrice");
//       break;

//     case "highPriceSort":
//       redirect("/cars?sort=highestPrice");
//       break;
  
//     default:
//       redirect("/cars");
//       break;
//   }
// }

// export async function filterCars(formData: FormData){
//   redirect(`/cars?condition=${formData.get("conditions") || "all"}&transmission=${formData.get("transmissions") || 'all'}&fuel=${formData.get("fuels") || 'all'}`);
// }


// export async function filterAndSortCars(formData: FormData){
//   const sort = formData.get("sort");
//   let sortQuery = "";
//   switch(sort){
//     case "defaultSort":
//       sortQuery ="";
//       break;
//     case "newestSort":
//       sortQuery = "&sort=newestCars";
//       break;
    
//     case "oldestSort":
//       sortQuery = "&sort=oldestCars";
//       break;

//     case "lowestPriceSort":
//       sortQuery = "&sort=lowestPrice";
//       break;

//     case "highPriceSort":
//       sortQuery = "&sort=highestPrice";
//       break;
  
//     default:
//       sortQuery = "";
//       break;
//   }
//   redirect(`/products?filter=no${sortQuery}`);

  // za kasnije kada dodjem do filtera
//   redirect(`/products?condition=${formData.get("conditions") || "all"}&transmission=${formData.get("transmissions") || 'all'}&fuel=${formData.get("fuels") || 'all'}${sortQuery}`);
// }