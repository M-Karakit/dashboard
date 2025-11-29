export const searchInputData = {
    type: "search",
    placeholder: "Search product by name",
    icon: 'assets/imgs/search.svg',
    btn: 'ADD NEW PRODUCT',
}

export const showProductData  = {
    price: "Price: ",
    added_at: "Added At: ",
    updated_at: "Updated At: "
}

export const productFormData = {
  inputs: [
    {
      type: "text",
      name: "name",
      placeholder: "Enter The Product Name",
      lable: "Name",
      width: "half" as const
    },
    {
      type: "number", 
      name: "price",
      placeholder: "Enter The Product Price",
      lable: "Price",
      width: "half" as const
    },
    {
      type: "file",
      name: "image",
      lable: "Image",
      width: "half" as const
    }
  ],
  submitText: "Save"
}

export const deleteProductData = {
  title: 'Are you sure you want to delete the product?',
  buttons: [
    {
      text: 'Yes',
    },
    {
      text: 'No'
    }
  ]
}
