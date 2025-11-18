৫. Union এবং Intersection টাইপ এর উদাহরণ নিচে দেওয়া হলঃ

Union বলতে মুলত Typescript এর এমন টাইপকে বোঝায় যেখানে কোন variable এর টাইপ ডিফাইন করলে একাধিক টাইপের
যেকোন একটা থাকলেই টাইপের শর্ত পূরণ হবে। Union মানে হল or বা সোজা বাংলাতে "হয় এটি নতুবা অন্যটি" ।

let userId:string | number;
userId="p-220";
usrId=220;
দুই টাইপের ক্ষেত্রেই এটি সঠিক, কোন এরর দেবে না typescript।

Intersection এর সময় দুই বা তার চেয়ে অধিক যত type থাকবে সবগুলোকে সত্য হতে হবে , একটা মিস গেলেও হবে না। and মানে সবকয়টিই

type Person={name:string};
type Profession={designation:string};

type FullInfo=Person & Profession;

const info:FullInfo={
name:"Jubayer",
designation:"Manager"
}

২. keyof keyword Typescript এর এমন একটি keyword যেটা যেকোন object type এর key গুলোকে type হিসেবে আলাদা করে বের করে আনে।
আমরা যদি কোন object এর type define করি তারপর keyof সেই object এর type এর আগে লেখে দেই , সাথে সাথে সেই object এর সব key কে string
literal type বানিয়ে Union use করে সব আলাদা করে বের করে আনবে। এতে অনেক বড় object এর ক্ষেত্রে আমাকে hard code করে লেখা লাগবে না string literal type গুলোকে । আর কোডে ভুল হওয়ার সম্ভাবনাও থাকবে না।

type Person={name:string;age:number; city:string; country:string};
type PersonKeys= keyof Person;

এখানে PersonKeys   এর  কোডটি আসলে এভাবে literal type এ Union দিয়ে রুপান্তরিত হবে -> "name" | "age" | "city" | "country"
