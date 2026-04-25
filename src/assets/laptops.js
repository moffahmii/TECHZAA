import mac16 from '../assets/MacBook-Pro-16-inch-M4-Pro-Chip-with-14-core-CPU-20-core-GPU-24GB-Unified-Memory-512GB-SSD-Storage-_6635_1.webp'
import mac15 from '../assets/MacBook Air 15_ (2023) - Apple M2 mit 8‐Core CPU und 10-core GPU - 8GB RAM - SSD 512GB - QWERTY - Englisch.jpg'
import dellxps from '../assets/Dell XPS 15 9530 15_ Core i7 2_4 GHz - SSD 512 GB - 16GB AZERTY - Französisch.jpg'
import dellalienware from '../assets/Dell Alienware m18 R2_ il nuovo laptop con Intel di 14a generazione.jpg'
import hpspecter from '../assets/HP Spectre X360 Laptop 14-ef0001TU (i7-1255U, 16GB , 1TB SSD, 13_5 WUXGA IPS TOUCH, Win11H + H&S).jpg'
import hpvectus from '../assets/HP Victus 16-s0004ns gaming.jpg'
import lenovothinkpad from '../assets/Lenovo ThinkPad X1 Carbon 14-inch (2019) - Core i5-8250U - 8 GB - SSD 256 GB.jpg'
import lenvovlegion from '../assets/Lenovo Legion 5 15 Gaming Laptop.jpg'
import asusrug from '../assets/ASUS - ROG Zephyrus G14 14_ Gaming Laptop - AMD Ryzen 7 - 16GB Memory - NVIDIA GeForce GTX 1660 Ti - 512GB SSD - Eclipse Gray.jpg'
import acerpredator from '../assets/Acer Predator Helios 18 AI PH18-73 PH18-73-97XC 18_ Gaming Notebook - WQXGA - 250 Hz - Intel Core Ultra 9 275HX - 64 GB - 1 TB SSD - US International Keyboard - Black.jpg'
import asuszenbok from '../assets/ASUS Zenbook Duo (2024) UX8406MA-PS99T Launched in the US ( Intel Core Ultra 9 _ Iris Xe Graphics _….jpg'
import acerswif from '../assets/Acer Swift Go 16 OLED (SFG16-72-518S) Ultrabook_Laptop _ 16 Inch 3_2K OLED 120Hz Display _ Intel Core Ultra 5 125U _ 16 GB RAM _ 512 GB SSD _ Intel Graphics _ Windows 11 _ QWERTZ Keyboard _ Grey.jpg'
import msistealth from '../assets/MSI Stealth A16 AI+ A3XWIG-043 AMD Ryzen AI 9 HX 370 Laptop 40,6 cm (16_) Quad HD+ 32 GB LPDDR5x-SDRAM 2 TB SSD NVIDIA GeForce RTX 5080 Wi-Fi 7.jpg'
import msiraidar from '../assets/MSI Raider GE68 HX 16_ FHD+ 144Hz Gaming, i9-13950HX, 32GB, 1TB SSD, RTX 4060, W11H.jpg'
import razerblade from '../assets/Razer Blade 15 Base Gaming Laptop 2020_ Intel Core i7-10750H 6-Core, NVIDIA GeForce GTX 1660 Ti, 15_6_ FHD 1080p 120Hz, 16GB RAM, 256GB SSD, CNC Aluminum, Chroma RGB Lighting, Black,Windows 10 Home.jpg'
import surface from '../assets/B0D925VDPM.jpg'
import lggram from '../assets/LG gram 17Z90TL - 17 Inch 2_5K IPS Ultra-Lightweight Laptop, Intel Core Ultra 7 258V 47TOPS NPU - EVO Edition, 32GB RAM, 1TB SSD, Windows 11 Home,.jpg'
import galaxybook from '../assets/Samsung Galaxy Books _ Galaxy Book3, Book2, Pro _ Samsung US.jpg'
import huaweimatebook from '../assets/Huawei MateBook X Pro 2020 Laptop, touchscreen FullView Ultrabook da 13_9 Pollici, Intel i5 10210U, 16 GB RAM, 512 GB SSD, NVIDIA GeForce MX250, Huawei Share, Windows 10 Home, Grigio_Verde Smeraldo.jpg'
import gigabyte from '../assets/How to download the Android 14 Beta 1 on your phone _ Cloudorian Tech Blog.jpg'
import asusvivo from '../assets/ASUS Vivobook-M1607KA 16_ WUXGA 1920x1200 IPS Laptop 4-Core AMD Ryzen AI 5 330 16GB LPDDR5 512GB SSD AMD Radeon Graphics Shared Wi-Fi 6 1080p + IR.jpg'
import hpenvy from '../assets/hp envy.jpg'

export const laptops = [

    {
        id: 1,
        title: "MacBook Pro 16 M3 Max",
        brand: "Apple",
        price: 3499,
        rating: 5,
        stock: 5,
        thumbnail: mac16,
        specs: { storage: "1TB SSD", ram: "36GB", processor: "M3 Max" }
    },
    {
        id: 2,
        title: "MacBook Air 15 M2",
        brand: "Apple",
        price: 1299,
        rating: 4.8,
        stock: 20,
        thumbnail: mac15,
        specs: { storage: "256GB SSD", ram: "8GB", processor: "M2" }
    },
    {
        id: 3,
        title: "Dell XPS 15 9530",
        brand: "Dell",
        price: 2199,
        rating: 4.8,
        stock: 12,
        thumbnail: dellxps,
        specs: { storage: "1TB SSD", ram: "32GB", processor: "Intel i9" }
    },
    {
        id: 4,
        title: "Dell Alienware m18",
        brand: "Dell",
        price: 2999,
        rating: 4.9,
        stock: 4,
        thumbnail: dellalienware,
        specs: { storage: "2TB SSD", ram: "64GB", processor: "Intel i9" }
    },
    {
        id: 5,
        title: "HP Spectre x360",
        brand: "HP",
        price: 1399,
        rating: 4.7,
        stock: 15,
        thumbnail: hpspecter,
        specs: { storage: "512GB SSD", ram: "16GB", processor: "Intel i7" }
    },
    {
        id: 6,
        title: "HP Victus 16",
        brand: "HP",
        price: 899,
        rating: 4.2,
        stock: 30,
        thumbnail: hpvectus,
        specs: { storage: "512GB SSD", ram: "16GB", processor: "Intel i5" }
    },
    {
        id: 7,
        title: "Lenovo ThinkPad X1 Carbon",
        brand: "Lenovo",
        price: 1699,
        rating: 4.8,
        stock: 10,
        thumbnail: lenovothinkpad,
        specs: { storage: "512GB SSD", ram: "16GB", processor: "Intel i7" }
    },
    {
        id: 8,
        title: "Lenovo Legion 5 Pro",
        brand: "Lenovo",
        price: 1499,
        rating: 4.7,
        stock: 14,
        thumbnail: lenvovlegion,
        specs: { storage: "1TB SSD", ram: "32GB", processor: "Ryzen 7" }
    },
    {
        id: 9,
        title: "Asus ROG Zephyrus G14",
        brand: "Asus",
        price: 1599,
        rating: 4.9,
        stock: 8,
        thumbnail: asusrug,
        specs: { storage: "1TB SSD", ram: "16GB", processor: "Ryzen 9" }
    },
    {
        id: 10,
        title: "Asus Zenbook Duo",
        brand: "Asus",
        price: 1699,
        rating: 4.9,
        stock: 10,
        thumbnail: asuszenbok,
        specs: { storage: "1TB SSD", ram: "16GB", processor: "Intel Ultra 7" }
    },
    {
        id: 11,
        title: "Acer Predator Helios 18",
        brand: "Acer",
        price: 2299,
        rating: 4.8,
        stock: 12,
        thumbnail: acerpredator,
        specs: { storage: "1TB SSD", ram: "32GB", processor: "Intel i9" }
    },
    {
        id: 12,
        title: "Acer Swift Edge",
        brand: "Acer",
        price: 1100,
        rating: 4.3,
        stock: 25,
        thumbnail: acerswif,
        specs: { storage: "512GB SSD", ram: "16GB", processor: "Ryzen 7" }
    },
    {
        id: 13,
        title: "MSI Stealth 16",
        brand: "MSI",
        price: 1999,
        rating: 4.6,
        stock: 9,
        thumbnail: msistealth,
        specs: { storage: "1TB SSD", ram: "32GB", processor: "Intel i7" }
    },
    {
        id: 14,
        title: "MSI Raider GE78",
        brand: "MSI",
        price: 2599,
        rating: 4.7,
        stock: 7,
        thumbnail: msiraidar,
        specs: { storage: "2TB SSD", ram: "32GB", processor: "Intel i9" }
    },
    {
        id: 15,
        title: "Razer Blade 15",
        brand: "Razer",
        price: 2499,
        rating: 4.7,
        stock: 6,
        thumbnail: razerblade,
        specs: { storage: "1TB SSD", ram: "32GB", processor: "Intel i9" }
    },
    {
        id: 16,
        title: "Microsoft Surface Laptop 5",
        brand: "Microsoft",
        price: 999,
        rating: 4.5,
        stock: 18,
        thumbnail: surface,
        specs: { storage: "256GB SSD", ram: "8GB", processor: "Intel i5" }
    },
    {
        id: 17,
        title: "LG Gram 17",
        brand: "LG",
        price: 1499,
        rating: 4.6,
        stock: 10,
        thumbnail: lggram,
        specs: { storage: "1TB SSD", ram: "16GB", processor: "Intel i7" }
    },
    {
        id: 18,
        title: "Samsung Galaxy Book 3",
        brand: "Samsung",
        price: 2199,
        rating: 4.7,
        stock: 7,
        thumbnail: galaxybook,
        specs: { storage: "1TB SSD", ram: "32GB", processor: "Intel i9" }
    },
    {
        id: 19,
        title: "Huawei MateBook X Pro",
        brand: "Huawei",
        price: 1599,
        rating: 4.7,
        stock: 8,
        thumbnail: huaweimatebook,
        specs: { storage: "1TB SSD", ram: "16GB", processor: "Intel i7" }
    },
    {
        id: 21,
        title: "Gigabyte Aero 14",
        brand: "Gigabyte",
        price: 1450,
        rating: 4.4,
        stock: 11,
        thumbnail: gigabyte,
        specs: { storage: "1TB SSD", ram: "16GB", processor: "Intel i7" }
    },
    {
        id: 22,
        title: "Asus Vivobook Pro",
        brand: "Asus",
        price: 1099,
        rating: 4.5,
        stock: 20,
        thumbnail: asusvivo,
        specs: { storage: "1TB SSD", ram: "16GB", processor: "Intel i7" }
    },
    {
        id: 23,
        title: "HP Envy 16",
        brand: "HP",
        price: 1299,
        rating: 4.6,
        stock: 13,
        thumbnail: hpenvy,
        specs: { storage: "1TB SSD", ram: "16GB", processor: "Intel i7" }
    },
];