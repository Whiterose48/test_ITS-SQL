/**
 * SQL Practice Problems Database
 * All problems use real Bike Store data
 */

export const problems = [
  // SECTION 1: Basic SELECT & Calculation (7 problems)
  {
    id: 1,
    title: "Select All Products",
    difficulty: "beginner",
    category: "Basic SELECT",
    description: "จงเขียน SQL Statement แสดงข้อมูลสินค้าทั้งหมด",
    table: "products",
    columns: [
      { name: "product_id", type: "INTEGER" },
      { name: "product_name", type: "VARCHAR(255)" },
      { name: "brand_id", type: "INTEGER" },
      { name: "category_id", type: "INTEGER" },
      { name: "model_year", type: "SMALLINT" },
      { name: "list_price", type: "DECIMAL" }
    ],
    requirements: [
      "ใช้คำสั่ง SELECT เพื่อเลือกข้อมูลทั้งหมด",
      "เลือกข้อมูลจากตาราง products",
      "ใช้เครื่องหมาย * เพื่อดึงคอลัมน์ทั้งหมด"
    ],
    goldenQuery: "SELECT * FROM products",
    starterCode: "-- เลือกข้อมูลสินค้าทั้งหมด\nSELECT ",
    hintRules: ['basic_select']
  },
  {
    id: 2,
    title: "Select Staff Emails",
    difficulty: "beginner",
    category: "Basic SELECT",
    description: "จงเขียน SQL Statement แสดงอีเมลของพนักงานทุกคน",
    table: "staffs",
    columns: [
      { name: "staff_id", type: "INTEGER" },
      { name: "first_name", type: "VARCHAR(50)" },
      { name: "last_name", type: "VARCHAR(50)" },
      { name: "email", type: "VARCHAR(255)" },
      { name: "phone", type: "VARCHAR(20)" },
      { name: "store_id", type: "INTEGER" }
    ],
    requirements: [
      "ใช้คำสั่ง SELECT เพื่อเลือกคอลัมน์เฉพาะ",
      "เลือก email จากตาราง staffs เท่านั้น"
    ],
    goldenQuery: "SELECT email FROM staffs",
    starterCode: "-- เลือกอีเมลพนักงาน\nSELECT ",
    hintRules: ['basic_select']
  },
  {
    id: 3,
    title: "Select Brand ID and Name",
    difficulty: "beginner",
    category: "Basic SELECT",
    description: "จงเขียน SQL Statement แสดงรหัสยี่ห้อ และ ชื่อยี่ห้อทั้งหมด",
    table: "brands",
    columns: [
      { name: "brand_id", type: "INTEGER" },
      { name: "brand_name", type: "VARCHAR(255)" }
    ],
    requirements: [
      "ใช้คำสั่ง SELECT เพื่อเลือกคอลัมน์ที่ต้องการ",
      "เลือก brand_id และ brand_name จากตาราง brands",
      "ดึงข้อมูลทั้งหมดที่มีในตาราง"
    ],
    goldenQuery: "SELECT brand_id, brand_name FROM brands",
    starterCode: "-- เลือกรหัสและชื่อยี่ห้อ\nSELECT ",
    hintRules: ['basic_select']
  },
  {
    id: 4,
    title: "Calculate Total Price",
    difficulty: "intermediate",
    category: "Basic SELECT & Calculation",
    description: "จงเขียน SQL Statement แสดงรหัสรายการสั่งซื้อ, รหัสสินค้า, และคำนวณราคาทั้งหมดของสินค้า (quantity * list_price) โดยให้ตั้งชื่อคอลัมน์ใหม่ว่า 'Total Price'",
    table: "order_items",
    columns: [
      { name: "item_id", type: "INTEGER" },
      { name: "order_id", type: "INTEGER" },
      { name: "product_id", type: "INTEGER" },
      { name: "quantity", type: "INTEGER" },
      { name: "list_price", type: "DECIMAL" },
      { name: "discount", type: "DECIMAL" }
    ],
    requirements: [
      "ใช้การคำนวณเพื่อ คูณ quantity * list_price",
      "ใช้ AS เพื่อตั้งชื่อคอลัมน์ใหม่ว่า 'Total Price'",
      "เลือก item_id, product_id, และผลการคำนวณ"
    ],
    goldenQuery: "SELECT item_id, product_id, quantity * list_price AS 'Total Price' FROM order_items",
    starterCode: "-- คำนวณราคารวม\nSELECT ",
    hintRules: ['basic_select', 'alias_column']
  },
  {
    id: 5,
    title: "Calculate Product Age",
    difficulty: "intermediate",
    category: "Basic SELECT & Calculation",
    description: "จงเขียน SQL Statement แสดงชื่อสินค้า, ปีที่สินค้าออกขาย และคำนวณจำนวนปีที่สินค้าได้วางขายนับจากปี 2026 โดยให้ตั้งชื่อคอลัมน์ใหม่ว่า 'Product Age'",
    table: "products",
    columns: [
      { name: "product_id", type: "INTEGER" },
      { name: "product_name", type: "VARCHAR(255)" },
      { name: "model_year", type: "SMALLINT" },
      { name: "list_price", type: "DECIMAL" }
    ],
    requirements: [
      "ใช้การคำนวณ 2026 - model_year เพื่อได้อายุสินค้า",
      "ใช้ AS เพื่อตั้งชื่อคอลัมน์ว่า 'Product Age'",
      "เลือก product_name, model_year, และผลการคำนวณ"
    ],
    goldenQuery: "SELECT product_name, model_year, 2026 - model_year AS 'Product Age' FROM products",
    starterCode: "-- คำนวณอายุสินค้า\nSELECT ",
    hintRules: ['basic_select', 'alias_column']
  },
  {
    id: 6,
    title: "Alias Column Names",
    difficulty: "beginner",
    category: "Basic SELECT",
    description: "จงเขียน SQL Statement แสดงชื่อสินค้า และราคาขายปลีก โดยให้ตั้งชื่อคอลัมน์ว่า 'Name of Product' และ 'Price' ตามลำดับ",
    table: "products",
    columns: [
      { name: "product_id", type: "INTEGER" },
      { name: "product_name", type: "VARCHAR(255)" },
      { name: "list_price", type: "DECIMAL" }
    ],
    requirements: [
      "ใช้ AS เพื่อตั้งชื่อคอลัมน์เป็น 'Name of Product'",
      "ใช้ AS เพื่อตั้งชื่อคอลัมน์เป็น 'Price'",
      "เลือก product_name และ list_price จากตาราง"
    ],
    goldenQuery: "SELECT product_name AS 'Name of Product', list_price AS 'Price' FROM products",
    starterCode: "-- ตั้งชื่อคอลัมน์ใหม่\nSELECT ",
    hintRules: ['basic_select', 'alias_column']
  },
  {
    id: 7,
    title: "Select All Brands",
    difficulty: "beginner",
    category: "Basic SELECT",
    description: "จงเขียน SQL Statement แสดงข้อมูลแบรนด์จักรยานทั้งหมด",
    table: "brands",
    columns: [
      { name: "brand_id", type: "INTEGER" },
      { name: "brand_name", type: "VARCHAR(255)" }
    ],
    requirements: [
      "ใช้คำสั่ง SELECT * เพื่อเลือกคอลัมน์ทั้งหมด",
      "ดึงข้อมูลจากตาราง brands",
      "แสดงผลทั้งหมดที่มี"
    ],
    goldenQuery: "SELECT * FROM brands",
    starterCode: "-- เลือกข้อมูลแบรนด์\nSELECT ",
    hintRules: ['basic_select']
  },

  // SECTION 2: String Manipulation & DISTINCT (3 problems)
  {
    id: 8,
    title: "Concatenate Staff Name",
    difficulty: "intermediate",
    category: "String Manipulation",
    description: "จงเขียน SQL Statement แสดงชื่อจริงและนามสกุลของพนักงานทุกคน โดยรวมไว้ภายใน 1 คอลัมน์ (คั่นด้วย 1 ช่องว่าง)",
    table: "staffs",
    columns: [
      { name: "staff_id", type: "INTEGER" },
      { name: "first_name", type: "VARCHAR(50)" },
      { name: "last_name", type: "VARCHAR(50)" }
    ],
    requirements: [
      "ใช้ฟังก์ชัน CONCAT() เพื่อรวมข้อความ",
      "รวม first_name และ last_name คั่นด้วยช่องว่าง",
      "ดึงข้อมูลจากตาราง staffs"
    ],
    goldenQuery: "SELECT CONCAT(first_name, ' ', last_name) FROM staffs",
    starterCode: "-- รวมชื่อและนามสกุล\nSELECT ",
    hintRules: ['string_functions']
  },
  {
    id: 9,
    title: "Customer Full Name and Email",
    difficulty: "intermediate",
    category: "String Manipulation",
    description: "จงเขียน SQL Statement แสดงรายชื่อลูกค้าทุกคน ตั้งชื่อคอลัมน์ว่า 'full_name' (ประกอบด้วยชื่อจริง คั่นด้วย 1 ช่องว่าง ตามด้วยนามสกุล) และคอลัมน์ที่สองแสดงอีเมล",
    table: "customers",
    columns: [
      { name: "customer_id", type: "INTEGER" },
      { name: "first_name", type: "VARCHAR(50)" },
      { name: "last_name", type: "VARCHAR(50)" },
      { name: "email", type: "VARCHAR(255)" }
    ],
    requirements: [
      "ใช้ฟังก์ชัน CONCAT() เพื่อรวม first_name และ last_name",
      "ตั้งชื่อคอลัมน์โดยใช้ AS full_name",
      "เลือก email ด้วย"
    ],
    goldenQuery: "SELECT CONCAT(first_name, ' ', last_name) AS full_name, email FROM customers",
    starterCode: "-- ชื่อเต็มและอีเมล\nSELECT ",
    hintRules: ['string_functions', 'alias_column']
  },
  {
    id: 10,
    title: "Distinct Cities and States",
    difficulty: "intermediate",
    category: "DISTINCT",
    description: "จงเขียน SQL Statement แสดงชื่อเมือง และชื่อรัฐที่ลูกค้าทุกคนอาศัยอยู่ โดยไม่แสดงแถวที่มีข้อมูลซ้ำ",
    table: "customers",
    columns: [
      { name: "customer_id", type: "INTEGER" },
      { name: "city", type: "VARCHAR(50)" },
      { name: "state", type: "VARCHAR(50)" }
    ],
    requirements: [
      "ใช้คำสั่ง DISTINCT เพื่อลบแถวที่ซ้ำกัน",
      "เลือก city และ state จากตาราง customers",
      "แสดงเฉพาะชุดค่าที่ไม่ซ้ำกัน"
    ],
    goldenQuery: "SELECT DISTINCT city, state FROM customers",
    starterCode: "-- เมืองและรัฐ (ไม่ซ้ำ)\nSELECT ",
    hintRules: ['distinct_clause']
  },
];
