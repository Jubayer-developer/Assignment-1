const formatValue = (
  value: string | number | boolean
): string | number | boolean => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }
};

const getLength = (input: string | any[]): number => {
  if (typeof input === "string") {
    return input.length;
  } else if (Array.isArray(input)) {
    return input.length;
  }
};

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

const person1 = new Person("Jubayer", 24);

type Product = {
  title: string;
  rating: number;
};

const filterByRating = (productsArray: Product[]): Product[] => {
  productsArray.forEach((product) => {
    if (product.rating < 0 || product.rating > 5) {
      throw new Error("Rating must be between 0 and 5");
    }
  });
  return [...productsArray.filter((product) => product.rating >= 4)];
};

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
const filterActiveUsers = (usersArray: User[]): User[] => {
  return [...usersArray.filter((user) => user.isActive === true)];
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (newBook: Book) => {
  const { title, author, publishedYear, isAvailable } = newBook;

  console.log(
    `Title: ${title}, Author: ${author}, Published: ${publishedYear}, Available: ${
      isAvailable ? "Yes" : "No"
    }`
  );
};

const getUniqueValues = (
  arr1: (string | number)[],
  arr2: (string | number)[]
): (string | number)[] => {
  let mergedArray: (string | number)[] = [];
  let insertedArrayValue = {};

  for (let i = 0; i < arr1.length; i++) {
    const element = arr1[i];
    if (!insertedArrayValue[element]) {
      mergedArray[mergedArray.length] = element;
      insertedArrayValue[element] = true;
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    const element = arr2[i];
    if (!insertedArrayValue[element]) {
      mergedArray[mergedArray.length] = element;
      insertedArrayValue[element] = true;
    }
  }

  return mergedArray;
};

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: Product[]): number => {
  if (products.length === 0) {
    return 0;
  }

  const totalPrice = products
    .map((product) => {
      if (product.discount < 0 || product.discount > 100) {
        throw new Error("Discount must be between 0 and 100");
      }
      let basePrice = product.price * product.quantity;
      let discount = product.discount ?? 0;

      let discountRate = discount / 100;
      let discountedPrice = basePrice - basePrice * discountRate;
      return discountedPrice;
    })
    .reduce((subtotal, currentPrice) => subtotal + currentPrice, 0);

  return totalPrice;
};
