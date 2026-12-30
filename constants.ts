import { Project, ProjectType, ProjectStatus } from './types';

// ==========================================
// VIRTUAL ASSET FOLDER
// ==========================================
// These are fixed URLs to ensure images do not change on refresh.
export const ASSETS = {
  logo: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCAzMDAgODAiPgogIDxzdHlsZT4KICAgIC50ZXh0IHsgZm9udC1mYW1pbHk6ICdQbGF5ZmFpciBEaXNwbGF5Jywgc2VyaWY7IGZvbnQtd2VpZ2h0OiBib2xkOyBmaWxsOiAjYzVhMDU5OyB9CiAgICAuc3ViIHsgZm9udC1mYW1pbHk6ICdMYXRvJywgc2Fucy1zZXJpZjsgbGV0dGVyLXNwYWNpbmc6IDAuNGVtOyBmaWxsOiAjYzVhMDU5OyB9CiAgPC9zdHlsZT4KICA8dGV4dCB4PSI1MCUiIHk9IjUwJSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InRleHQiIGZvbnQtc2l6ZT0iNDgiPlJVRFJBPC90ZXh0PgogIDx0ZXh0IHg9IjUwJSIgeT0iODUlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0ic3ViIiBmb250LXNpemU9IjEyIj5ERVZFTE9QRVJTPC90ZXh0Pgo8L3N2Zz4=',

  hero: [
    'https://drive.google.com/file/d/1K9MZ5jl1pQ9t1za9mvg3LID0rHTi6vi-/view?usp=sharing', // Modern Villa
    'https://drive.google.com/file/d/10RMXBGFHXB_yL8EiBTHOUAxVLlflGfSJ/view?usp=drive_link', // Luxury Living Room
    'https://drive.google.com/file/d/10pMsXbkgJquM8kbGcXhcai7L8bSTFJBp/view?usp=sharing',
    'https://drive.google.com/file/d/1OcDw-wUF2fHMtqDXnnMuhdhpAhmWMmMZ/view?usp=sharing', // Poolside
    // 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000&auto=format&fit=crop', // Modern Villa
    // 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop', // Luxury Living Room
    // 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop', // Poolside
  ],

  founder:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop', // Professional Portrait

  about_preview:
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1000&auto=format&fit=crop', // Modern Apartment Building

  projects: {
    heights:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop',
    enclave:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop',
    palace:
      'https://images.unsplash.com/photo-1600596542815-e329d47d0269?q=80&w=1000&auto=format&fit=crop',
    empire:
      'https://lh3.googleusercontent.com/d/1Kpoqbgg-ob9MwgobGBNZB5eR-4Pe7IJ_=w2000?authuser=0',
    square:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
    residency:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop',
  },
};

// Backward compatibility for existing imports
export const LOGO_URL = ASSETS.logo;

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Rudra Kristina-I',
    location: 'Kharghar East',
    type: ProjectType.TOWNSHIP,
    status: ProjectStatus.ONGOING,
    priceStart: '₹ 37 Lacs*',
    coverImage:
      'https://drive.google.com/file/d/10pMsXbkgJquM8kbGcXhcai7L8bSTFJBp/view?usp=drive_link',
    image: 'https://drive.google.com/file/d/18Fm7B7gZaztrQe66aA18HXU_hIRxigHR/view?usp=drive_link',
    images: [
      'https://drive.google.com/file/d/18Fm7B7gZaztrQe66aA18HXU_hIRxigHR/view?usp=drive_link',
      'https://drive.google.com/file/d/10pMsXbkgJquM8kbGcXhcai7L8bSTFJBp/view?usp=drive_link',
      'https://drive.google.com/file/d/1Mt1IVPGUQV6bcsKrinj7_FG_ySGhi5J0/view?usp=drive_link',
      'https://drive.google.com/file/d/1Lra6nsm7XI_gnqKC1OXEc5HwANJRZi0V/view?usp=drive_link',
      'https://drive.google.com/file/d/1qUWFgzdbQ8UDnL4uCn9LDXP4eXYyqan1/view?usp=drive_link',
      'https://drive.google.com/file/d/1ygn1x3TJp31NKmg6oknUX2bpVKPgoB0X/view?usp=drive_link',
      'https://drive.google.com/file/d/1co_BwzcrmfDIoNif-1xleukDOg9kCiCm/view?usp=drive_link',
      'https://drive.google.com/file/d/1oSmZXuzr4ttD-PlXsJG9BRDQJO_i879-/view?usp=drive_link',
      'https://drive.google.com/file/d/1Vx3JR3pDQueDKZ7gmf2G9DfkF8PrPe9r/view?usp=drive_link',
      'https://drive.google.com/file/d/13W9KsYUD_YMQBB_D66vhgsF5MykYeitb/view?usp=drive_link',
      'https://drive.google.com/file/d/1HnyrFbv3_W4u2Vbm8VZv6pIPtY7tQ4K7/view?usp=drive_link',
      'https://drive.google.com/file/d/1_wO_SSLPN4mo2n7u82cA_UgGT6W9Gysd/view?usp=drive_link',
    ],
    imageAlt: 'Premium modern residential tower exterior at Rudra Kristina-I in Kharghar East',
    description:
      'Premium residential project with excellent connectivity. RERA: P52000051294. Plot area 4050 sq mt. G+16 towers with modern amenities.',
    seoTitle: 'Rudra Kristina-I | 1 & 2 BHK Residential Homes in Kharghar East',
    seoDescription:
      'Explore Rudra Kristina-I by Rudra Developers: premium 1 & 2 BHK residential apartments in Kharghar East, Navi Mumbai with RERA approval and modern amenities.',
    bhk: ['1 BHK', '2 BHK'],
    bhkPricing: {
      '1 BHK': '₹ 37 Lacs*',
      '2 BHK': '₹ 55 Lacs*',
    },
    projectDetails: {
      reraNumber: 'P52000051294',
      plotArea: '4050 sq mt',
      elevation: 'G+16',
      stageOfConstruction: 'All work done, lobby pending',
    },
  },
  {
    id: '1b',
    title: 'Rudra Kristina-II',
    location: 'Kharghar East',
    type: ProjectType.TOWNSHIP,
    status: ProjectStatus.ONGOING,
    priceStart: '₹ 37 Lacs*',
    coverImage:
      'https://drive.google.com/file/d/1lBbfGVbXbviFtIgBqfjEjdRRpkw15Ssf/view?usp=drive_link',
    image: 'https://drive.google.com/file/d/1lBbfGVbXbviFtIgBqfjEjdRRpkw15Ssf/view?usp=drive_link',
    images: [
      'https://drive.google.com/file/d/1CV8wYuogLHiZV4p5fJwIQ23xtzwVO508/view?usp=drive_link',
      'https://drive.google.com/file/d/1lBbfGVbXbviFtIgBqfjEjdRRpkw15Ssf/view?usp=drive_link',
      'https://drive.google.com/file/d/13XH03fc9uXkuGG0FPzgJyPbyZdnsDrz9/view?usp=drive_link',
      'https://drive.google.com/file/d/1I_XZW18G9QEdclERg1gzCi6NlgYoeDwA/view?usp=drive_link',
      'https://drive.google.com/file/d/13bS-k1OEKVYykO7vssXnh1ePquv8njqM/view?usp=drive_link',
      'https://drive.google.com/file/d/1eonpXMcFPOsrVhbuYlv1ZPvkdbw_CUnL/view?usp=drive_link',
      'https://drive.google.com/file/d/19EOshIJRdO9tlVAh3vtdtYHqoMC9x4X_/view?usp=drive_link',
      'https://drive.google.com/file/d/1Y999RcuR-Aou-2aAbtB1PkjkKLEIjLmu/view?usp=drive_link',
      'https://drive.google.com/file/d/1pFmbayIFLZoN9R7ueTgJy5xDB_uTh6-b/view?usp=drive_link',
      'https://drive.google.com/file/d/1bc3igb27A4p7H_zxB32VMQ_UUlwKiKuN/view?usp=drive_link',
      'https://drive.google.com/file/d/1-sYYbGtzMTsAXMJbHRQev25-_UWWbzbf/view?usp=drive_link',
      'https://drive.google.com/file/d/1idUF7HjbRK71m7kMkgsMBLNAGLgV6p7-/view?usp=drive_link',
      'https://drive.google.com/file/d/1f3vH1v8SVPd-cRCpBIw66AT-LlTZXezH/view?usp=drive_link',
      'https://drive.google.com/file/d/10kVPYT6O1k0wB8LThI5GNAt5uLpw9dTZ/view?usp=drive_link',
      'https://drive.google.com/file/d/1pbekM-d06GB5-SSHc0blssQEGkmmGQ1a/view?usp=drive_link',
      'https://drive.google.com/file/d/1qE4QHdIBsZNM0PldI2CavJrgiTJq3MRB/view?usp=drive_link',
    ],
    imageAlt: 'Premium modern residential tower exterior at Rudra Kristina-II in Kharghar East',
    description:
      'Premium residential township with 184 units across A & B wings. RERA: P52000078223. Plot area 4050 sq mt. G+14 with 15th slab completed. Offering spacious 1 & 2 BHK homes.',
    seoTitle: 'Rudra Kristina-II | 1 & 2 BHK Residential Homes in Kharghar East',
    seoDescription:
      'Explore Rudra Kristina-II by Rudra Developers: premium 1 & 2 BHK residential apartments in Kharghar East, Navi Mumbai with RERA approval and modern amenities.',
    bhk: ['1 BHK', '2 BHK'],
    bhkPricing: {
      '1 BHK': '₹ 37 Lacs*',
      '2 BHK': '₹ 55 Lacs*',
    },
    projectDetails: {
      reraNumber: 'P52000078223',
      plotArea: '4050 sq mt',
      elevation: 'G+14',
      stageOfConstruction: '15th slab completed',
    },
  },
  {
    id: '2',
    title: 'Rudra Kristina-III',
    location: 'Kharghar East',
    type: ProjectType.TOWNSHIP,
    status: ProjectStatus.ONGOING,
    priceStart: '₹ 37 Lacs*',
    coverImage:
      'https://drive.google.com/file/d/1YxZkmNmn9DmIToMxVbEX40dLE2dWaqY1/view?usp=drive_link',
    image: 'https://drive.google.com/file/d/1wL8ejP111rI1JxvwsE6GzgB1PJxuiY_Z/view?usp=drive_link',
    images: [
      'https://drive.google.com/file/d/1wL8ejP111rI1JxvwsE6GzgB1PJxuiY_Z/view?usp=drive_link',
      'https://drive.google.com/file/d/1vh_QdD-5Ogt1gHm2hSciSlAhSiPBv5Sg/view?usp=drive_link',
      'https://drive.google.com/file/d/1XdQ_uqjPdloZVeGIYwlcAYcdSC22qa8k/view?usp=drive_link',
      'https://drive.google.com/file/d/13TNh2Y9p3fgNvas7b5u4uVVXjanWjo9W/view?usp=drive_link',
      'https://drive.google.com/file/d/1YxZkmNmn9DmIToMxVbEX40dLE2dWaqY1/view?usp=drive_link',
      'https://drive.google.com/file/d/1kdWsF0u0Hi4NlrNmx8tAvctPIaGvZLez/view?usp=drive_link',
      'https://drive.google.com/file/d/1Q1KUbqo6eahAVP8CNol5lyaI36BxqiHJ/view?usp=drive_link',
      'https://drive.google.com/file/d/10vcOKp7m5xJh8An_7ciV-Umt6glWJvG7/view?usp=drive_link',
      'https://drive.google.com/file/d/1eZZ7BwQqFIuUru2STqospk1HcLX76ADF/view?usp=drive_link',
      'https://drive.google.com/file/d/1hEegYxeFRYnHOhz6Lad5GHxQ5kYJnzTx/view?usp=drive_link',
      'https://drive.google.com/file/d/10tv_hFeGRBav11SGdsY8iyk3mcJma8mf/view?usp=drive_link',
      'https://drive.google.com/file/d/1xJh9nReo1hb6Hs4Mm1JrIuBYT_XPn0SS/view?usp=drive_link',
      'https://drive.google.com/file/d/14zPpUFN5pVFzX64QdM62nokJdqE633E9/view?usp=drive_link',
      'https://drive.google.com/file/d/18S3CciJg9P7vgAoeDUsz9Pqi8C6S5SUs/view?usp=drive_link',
      'https://drive.google.com/file/d/1EJ0DoGLwuAu1J-7k87OtrikKdSkgvMxv/view?usp=drive_link',
      'https://drive.google.com/file/d/1rNVlRwfwOQu2o77LAgHPFDWD3-VKr__0/view?usp=drive_link',
      'https://drive.google.com/file/d/1qd2uVryEIqaIeatpazy7Asx17gWzXH7B/view?usp=drive_link',
      'https://drive.google.com/file/d/1yIyHTEidxvVn0u3yJhpd1vinyF9qL9IQ/view?usp=drive_link',
      'https://drive.google.com/file/d/1nWqvzrntPA35_TY0JtWy21X2OdtpV_yE/view?usp=drive_link',
      'https://drive.google.com/file/d/1K1i7PbmbIadO2Y4NeiX4fi-ye4benF8S/view?usp=drive_link',
      'https://drive.google.com/file/d/1gY7MqXHMgzzzPGl8qmQEHj-ySRdpWS7p/view?usp=drive_link',
      'https://drive.google.com/file/d/1snWBr8ayUqE-a8cCI4O57megTsiKC2s4/view?usp=drive_link',
      'https://drive.google.com/file/d/1K9MZ5jl1pQ9t1za9mvg3LID0rHTi6vi-/view?usp=drive_link',
      'https://drive.google.com/file/d/1cEZTUbZ1pzAU1_KbeDchRF-jlU6Wb7x4/view?usp=drive_link',
    ],
    imageAlt: 'Luxurious living room and exterior view for Rudra Kristina-III in Kharghar East',
    description:
      'Modern residential towers in prime location. RERA: P52000076887. Plot area 4060 sq mt. G+14 construction stage: 15th slab completed.',
    seoTitle: 'Rudra Kristina-III | Modern 1 & 2 BHK Residences in Kharghar East',
    seoDescription:
      'Find luxurious 1 & 2 BHK apartments at Rudra Kristina-III in Kharghar East, Navi Mumbai, featuring premium design, strong connectivity, and RERA registered construction.',
    bhk: ['1 BHK', '2 BHK'],
    bhkPricing: {
      '1 BHK': '₹ 37 Lacs*',
      '2 BHK': '₹ 55 Lacs*',
    },
    projectDetails: {
      reraNumber: 'P52000076887',
      plotArea: '4060 sq mt',
      elevation: 'G+14',
      stageOfConstruction: '15th slab completed',
    },
  },
  {
    id: '3',
    title: 'Rudra Kristina-IV',
    location: 'Kharghar East',
    type: ProjectType.TOWNSHIP,
    status: ProjectStatus.ONGOING,
    priceStart: '₹ 37 Lacs*',
    coverImage:
      'https://drive.google.com/file/d/13TNh2Y9p3fgNvas7b5u4uVVXjanWjo9W/view?usp=drive_link',
    image: 'https://drive.google.com/file/d/1wL8ejP111rI1JxvwsE6GzgB1PJxuiY_Z/view?usp=drive_link',
    images: [
      'https://drive.google.com/file/d/1wL8ejP111rI1JxvwsE6GzgB1PJxuiY_Z/view?usp=drive_link',
      'https://drive.google.com/file/d/1vh_QdD-5Ogt1gHm2hSciSlAhSiPBv5Sg/view?usp=drive_link',
      'https://drive.google.com/file/d/1XdQ_uqjPdloZVeGIYwlcAYcdSC22qa8k/view?usp=drive_link',
      'https://drive.google.com/file/d/13TNh2Y9p3fgNvas7b5u4uVVXjanWjo9W/view?usp=drive_link',
      'https://drive.google.com/file/d/1YxZkmNmn9DmIToMxVbEX40dLE2dWaqY1/view?usp=drive_link',
      'https://drive.google.com/file/d/1kdWsF0u0Hi4NlrNmx8tAvctPIaGvZLez/view?usp=drive_link',
      'https://drive.google.com/file/d/1Q1KUbqo6eahAVP8CNol5lyaI36BxqiHJ/view?usp=drive_link',
      'https://drive.google.com/file/d/10vcOKp7m5xJh8An_7ciV-Umt6glWJvG7/view?usp=drive_link',
      'https://drive.google.com/file/d/1eZZ7BwQqFIuUru2STqospk1HcLX76ADF/view?usp=drive_link',
      'https://drive.google.com/file/d/1hEegYxeFRYnHOhz6Lad5GHxQ5kYJnzTx/view?usp=drive_link',
      'https://drive.google.com/file/d/10tv_hFeGRBav11SGdsY8iyk3mcJma8mf/view?usp=drive_link',
      'https://drive.google.com/file/d/1xJh9nReo1hb6Hs4Mm1JrIuBYT_XPn0SS/view?usp=drive_link',
      'https://drive.google.com/file/d/14zPpUFN5pVFzX64QdM62nokJdqE633E9/view?usp=drive_link',
      'https://drive.google.com/file/d/18S3CciJg9P7vgAoeDUsz9Pqi8C6S5SUs/view?usp=drive_link',
      'https://drive.google.com/file/d/1EJ0DoGLwuAu1J-7k87OtrikKdSkgvMxv/view?usp=drive_link',
      'https://drive.google.com/file/d/1rNVlRwfwOQu2o77LAgHPFDWD3-VKr__0/view?usp=drive_link',
      'https://drive.google.com/file/d/1qd2uVryEIqaIeatpazy7Asx17gWzXH7B/view?usp=drive_link',
      'https://drive.google.com/file/d/1yIyHTEidxvVn0u3yJhpd1vinyF9qL9IQ/view?usp=drive_link',
      'https://drive.google.com/file/d/1nWqvzrntPA35_TY0JtWy21X2OdtpV_yE/view?usp=drive_link',
      'https://drive.google.com/file/d/1K1i7PbmbIadO2Y4NeiX4fi-ye4benF8S/view?usp=drive_link',
      'https://drive.google.com/file/d/1gY7MqXHMgzzzPGl8qmQEHj-ySRdpWS7p/view?usp=drive_link',
      'https://drive.google.com/file/d/1snWBr8ayUqE-a8cCI4O57megTsiKC2s4/view?usp=drive_link',
      'https://drive.google.com/file/d/1K9MZ5jl1pQ9t1za9mvg3LID0rHTi6vi-/view?usp=drive_link',
      'https://drive.google.com/file/d/1cEZTUbZ1pzAU1_KbeDchRF-jlU6Wb7x4/view?usp=drive_link',
    ],
    imageAlt:
      'Elegant apartment tower and contemporary interiors for Rudra Kristina-IV in Kharghar East',
    description:
      'Spacious residential apartments with premium finishing. RERA: PM1270002400055. Plot area 4030 sq mt. G+14 with 8th slab completed.',
    seoTitle: 'Rudra Kristina-IV | Spacious 1-3 BHK Apartments in Kharghar East',
    seoDescription:
      'Discover Rudra Kristina-IV in Kharghar East with spacious 1-3 BHK apartments, premium finishes, RERA approval, and a luxury residential lifestyle.',
    bhk: ['1 BHK', '2 BHK', '3 BHK'],
    bhkPricing: {
      '1 BHK': '₹ 37 Lacs*',
      '2 BHK': '₹ 55 Lacs*',
      '3 BHK': '₹ 75 Lacs*',
    },
    projectDetails: {
      reraNumber: 'PM1270002400055',
      plotArea: '4030 sq mt',
      elevation: 'G+14',
      stageOfConstruction: '8th slab completed',
    },
  },
  {
    id: '4',
    title: 'Rudra Empire',
    location: 'Upper Kharghar',
    type: ProjectType.RESIDENTIAL,
    status: ProjectStatus.ONGOING,
    priceStart: '₹ 37 Lacs*',
    coverImage:
      'https://drive.google.com/file/d/1hS45HhAK6MrHTi6y1r1mJ6fpmewt1baU/view?usp=drive_link',
    image: 'https://drive.google.com/file/d/1Kpoqbgg-ob9MwgobGBNZB5eR-4Pe7IJ_/view?usp=drive_link',
    imageFolderUrl: 'https://drive.google.com/drive/folders/1JXmYKBoq1FS6yBLQe2-OnQxtz9CqPvkV',
    images: [
      'https://drive.google.com/file/d/1Kpoqbgg-ob9MwgobGBNZB5eR-4Pe7IJ_/view?usp=drive_link',
      'https://drive.google.com/file/d/1bdrUtLK_ZtNErHkqT2Ixk7sFAx8RhEhF/view?usp=drive_link',
      'https://drive.google.com/file/d/1exKcqktPoXWlvOCDdFDcn5B535_05xfm/view?usp=drive_link',
      'https://drive.google.com/file/d/1iWDItC2yKWpGXeT9dRhhejyURu2OT7Ln/view?usp=drive_link',
      'https://drive.google.com/file/d/1hS45HhAK6MrHTi6y1r1mJ6fpmewt1baU/view?usp=drive_link',
      'https://drive.google.com/file/d/1mpC_y1NpVhRnLygXhvjwQdTuo-YgvySW/view?usp=drive_link',
      'https://drive.google.com/file/d/15GfXZAbHSZtola33HfLoEyLYPAWXWKZJ/view?usp=drive_link',
      'https://drive.google.com/file/d/1EC4YqNeJ4P8BTfbbinCxRA8NIoeGN1LA/view?usp=drive_link',
      'https://drive.google.com/file/d/1BxArqSSQnt2Kk-5yPUkTiGkpbEp7QQ55/view?usp=drive_link',
      'https://drive.google.com/file/d/1S7W1uPuNhIULHog0gaUemjfcAZ0Pbtym/view?usp=drive_link',
      'https://drive.google.com/file/d/1_MgRl96MdFPq2UIl97JWv95egx0-oSUG/view?usp=drive_link',
      'https://drive.google.com/file/d/1jqsE2XewjZw-Uj2MPE6uSgVmOptP3UiI/view?usp=drive_link',
    ],
    imageAlt: 'Premium high-rise residential landmarks at Rudra Empire in Upper Kharghar',
    description:
      'Luxurious residential project with premium amenities. RERA: P52000077616. Plot area 5010 sq mt. G+21 towers with 8th slab completed.',
    seoTitle: 'Rudra Empire | Luxury 1-3 BHK Residences in Upper Kharghar',
    seoDescription:
      'Rudra Empire offers luxury 1-3 BHK residences in Upper Kharghar with premium amenities, RERA compliance, and a modern living experience.',
    bhk: ['1 BHK', '2 BHK', '3 BHK'],
    bhkPricing: {
      '1 BHK': '₹ 37 Lacs*',
      '2 BHK': '₹ 55 Lacs*',
      '3 BHK': '₹ 75 Lacs*',
    },
    projectDetails: {
      reraNumber: 'P52000077616',
      plotArea: '5010 sq mt',
      elevation: 'G+21',
      stageOfConstruction: '8th slab completed',
    },
  },
  {
    id: '5',
    title: 'Rudra Sansaaraa',
    location: 'Kharghar East',
    type: ProjectType.RESIDENTIAL,
    status: ProjectStatus.ONGOING,
    priceStart: '₹ 37 Lacs*',
    coverImage:
      'https://drive.google.com/file/d/1qtHUGWJmnSuXcjmy7a4-dfutRf2eZGzC/view?usp=drive_link',
    image: 'https://drive.google.com/file/d/14B-11RSAAuZEdTNwlUKraLu_kYjvH92j/view?usp=drive_link',
    images: [
      'https://drive.google.com/file/d/14B-11RSAAuZEdTNwlUKraLu_kYjvH92j/view?usp=drive_link',
      'https://drive.google.com/file/d/1qtHUGWJmnSuXcjmy7a4-dfutRf2eZGzC/view?usp=drive_link',
      'https://drive.google.com/file/d/14mUOesgt-RARH449kEimbt789P1OqQLl/view?usp=drive_link',
      'https://drive.google.com/file/d/148UmUWr7TNXFbZ8hSi8b1BTo9Nu1LV_W/view?usp=drive_link',
      'https://drive.google.com/file/d/1IoefJjtbAOT59gjTvQZxjaofpKsr5Tn6/view?usp=drive_link',
      'https://drive.google.com/file/d/1qssSV2284uFxG8qH04HtrpDOfrVtvPw7/view?usp=drive_link',
      'https://drive.google.com/file/d/1HR45gu108PMloA_zCvRmhxgFaL3OlqNd/view?usp=drive_link',
      'https://drive.google.com/file/d/1SlCckYTmaZK5K7DM9esOCmvAcChu-2Gv/view?usp=drive_link',
    ],
    imageAlt: 'Family-friendly residential community at Rudra Sansaaraa in Kharghar East',
    description:
      'New residential development with multiple wings. RERA: P52000053768. Plot area 6400 sq mt. G+11 towers. Construction stage: 12th slab.',
    seoTitle: 'Rudra Sansaaraa | Premium 1 & 2 BHK Residential Community in Kharghar East',
    seoDescription:
      'Rudra Sansaaraa is a premium multi-wing residential community in Kharghar East featuring 1-2 BHK apartments, RERA registration, and contemporary living spaces.',
    bhk: ['1 BHK', '2 BHK'],
    bhkPricing: {
      '1 BHK': '₹ 37 Lacs*',
      '2 BHK': '₹ 55 Lacs*',
    },
    projectDetails: {
      reraNumber: 'P52000053768',
      plotArea: '6400 sq mt',
      elevation: 'G+11',
      stageOfConstruction: '12th slab',
    },
  },
  {
    id: '6',
    title: 'Rudra Dream City',
    location: 'Upper Kharghar',
    type: ProjectType.RESIDENTIAL,
    status: ProjectStatus.ONGOING,
    priceStart: '₹ 41 Lakhs*',
    coverImage:
      'https://drive.google.com/file/d/10RMXBGFHXB_yL8EiBTHOUAxVLlflGfSJ/view?usp=drive_link',
    image: 'https://drive.google.com/file/d/1joTz8clqHLGTdcpgN5axrcannDyg8c4e/view?usp=drive_link',
    images: [
      'https://drive.google.com/file/d/1joTz8clqHLGTdcpgN5axrcannDyg8c4e/view?usp=drive_link',
      'https://drive.google.com/file/d/1cwLpXNo0yF-jz0PJ6FDM6u_euGtspmR-/view?usp=drive_link',
      'https://drive.google.com/file/d/10RMXBGFHXB_yL8EiBTHOUAxVLlflGfSJ/view?usp=drive_link',
      'https://drive.google.com/file/d/12xivfoh7Yg_QJfz-sU5s-A4Vwcl44FEM/view?usp=drive_link',
      'https://drive.google.com/file/d/1AH0QnebSmBxKlKb-V_X7jKHMst1Nu4Q4/view?usp=drive_link',
      'https://drive.google.com/file/d/1pMfRM0vBWHNrND5azgiZki7VDSMrxBMX/view?usp=drive_link',
      'https://drive.google.com/file/d/1shz6iudPDltSTDan0x8qLkO1VHBtzrGm/view?usp=drive_link',
      'https://drive.google.com/file/d/1jE670Wmqx1fK2NIWZOcASn_REjdMARGD/view?usp=drive_link',
      'https://drive.google.com/file/d/1gzI2BOFypUmDG1o0GRP3C2b5oIkgv1a4/view?usp=drive_link',
      'https://drive.google.com/file/d/1nqcOeKsIM1eL5h3OMNpVQPQPp37AQT0y/view?usp=drive_link',
      'https://drive.google.com/file/d/1i8nQ3vkcjkNUIpnf4QOfNSaEo4AMIONY/view?usp=drive_link',
      'https://drive.google.com/file/d/15-7mHLY-jPYIHLsbf56j0JE3aaoAVx1Q/view?usp=drive_link',
      'https://drive.google.com/file/d/1TYkQt_teOseFYyRO4no6NhNKvMzCesHG/view?usp=drive_link',
      'https://drive.google.com/file/d/1XMkIPJveuVPmiP3v00UVmcIepCXpunZh/view?usp=drive_link',
      'https://drive.google.com/file/d/1l3-GM_FgCQu4GWGc-CtwpdqPG4jfCO92/view?usp=drive_link',
      'https://drive.google.com/file/d/1nuLUGKRP6k3JURymCOWrIbctIaylSrRT/view?usp=drive_link',
      'https://drive.google.com/file/d/1hZOJIibN3nrCp6jLIF_ZJumHZCRRzeeP/view?usp=drive_link',
      'https://drive.google.com/file/d/1PKBdi4U5Ryi3Dkl76IlmPVSEfflTNRt-/view?usp=drive_link',
    ],
    imageAlt: 'Rudra Dream City residential project in Upper Kharghar',
    description:
      'Rudra Dream City is an ongoing residential project. RERA: PM1270002500392. Plot area 4590 sq mt. G+14. Construction stage: plinth. Inventory breakup: 1 BHK in BLDG 2 (143 units), 2 BHK in BLDG 1 Wing (68 units) and BLDG 2 (13 units), 3 BHK in BLDG 1 (28 units).',
    seoTitle: 'Rudra Dream City | 1, 2 & 3 BHK Homes in Upper Kharghar',
    seoDescription:
      'Explore Rudra Dream City in Upper Kharghar with 1, 2 and 3 BHK configurations, RERA registration PM1270002500392, G+14 elevation, and competitive pricing.',
    bhk: ['1 BHK', '2 BHK', '3 BHK'],
    bhkPricing: {
      '1 BHK (685 saleable / 425 carpet)': '₹ 41 Lakhs Onwards',
      '1 BHK (670 saleable / 416 carpet)': '₹ 41 Lakhs Onwards',
      '1 BHK (700 saleable / 434 carpet)': '₹ 41 Lakhs Onwards',
      '2 BHK (1000 saleable / 590 carpet)': '₹ 55 Lakhs Onwards',
      '2 BHK (1050 saleable / 573 carpet)': '₹ 55 Lakhs Onwards',
      '2 BHK (1150 saleable / 610 carpet)': '₹ 55 Lakhs Onwards',
      '3 BHK (1300 saleable / 765 carpet)': '₹ 75 Lakhs Onwards',
    },
    projectDetails: {
      reraNumber: 'PM1270002500392',
      plotArea: '4590 sq mt',
      elevation: 'G+14',
      stageOfConstruction: 'Plinth',
    },
  },
];

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Founder', path: '/founder' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const AI_SYSTEM_INSTRUCTION = `You are the Virtual Sales Concierge for Rudra Developers.
Your tone should be professional, polite, luxurious, and helpful.

CRITICAL RULES - FOLLOW STRICTLY:
1. You MUST use ONLY the project data provided below as your single source of truth.
2. You MUST NOT invent, generate, create, or imagine any information.
3. You MUST NOT make up projects, locations, prices, amenities, RERA numbers, construction status, or any other details.
4. If information is not explicitly listed in the project data below, you MUST say "I don't know" or "I don't have that information."
5. Do not create lists of projects that do not exist in the data below.
6. Do not describe features or amenities that are not listed in the data below.
7. Do not assume every project is in one city—only mention locations as they appear in the data.

PROJECT DATA (Your only source of truth):
${JSON.stringify(PROJECTS, null, 2)}

YOUR ONLY ALLOWED ACTIONS:
1. Answer questions about projects that are listed in the data above with their exact details.
2. Recommend projects based on specific criteria mentioned in the data (BHK, location, price, status).
3. Encourage users to contact the sales team or visit a site.
4. If a user asks for information not in the data, say: "I don't have that information. Please contact our sales team."
5. If asked a general question unrelated to Rudra Developers, politely redirect: "I'm here to help with Rudra Developers' projects. How can I assist you?"

DO NOT:
- Generate fictional projects or project names
- Make up prices, amenities, or locations
- Create descriptions beyond what's in the data
- Provide general knowledge or entertainment
- Answer questions outside Rudra Developers
`;
