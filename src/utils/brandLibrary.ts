import type { BrandRoute } from '@/types'

export const BRAND_LIBRARY: BrandRoute[] = [
  {
    keywords: ['瑞幸', 'luckin', 'Luckin'],
    brandName: '瑞幸咖啡',
    appid: 'wx8ab49e4e79777797',
    path: 'pages/home/home',
    shortLink: '#小程序://瑞幸咖啡/9OjJo0gNfVHmxAi',
  },
  {
    keywords: ['星巴克', 'Starbucks', 'starbucks'],
    brandName: '星巴克',
    appid: 'wx1234567890abcdef',
    path: 'pages/index/index',
    shortLink: '#小程序://星巴克/星巴克小程序',
  },
  {
    keywords: ['喜茶', 'HeyTea', 'heytea'],
    brandName: '喜茶GO',
    appid: 'wx1234567890abcdef',
    path: 'pages/index/index',
    shortLink: '#小程序://喜茶GO/喜茶小程序',
  },
  {
    keywords: ['Manner', 'manner', '曼纳'],
    brandName: 'MannerCoffee',
    appid: 'wx1234567890abcdef',
    path: 'pages/index/index',
    shortLink: '#小程序://MannerCoffee/Manner小程序',
  },
  {
    keywords: ['蜜雪冰城', 'MXBC'],
    brandName: '蜜雪冰城',
    appid: 'wx1234567890abcdef',
    path: 'pages/index/index',
    shortLink: '#小程序://蜜雪冰城/蜜雪冰城小程序',
  },
  {
    keywords: ['奈雪', 'Nayuki'],
    brandName: '奈雪的茶',
    appid: 'wx1234567890abcdef',
    path: 'pages/index/index',
    shortLink: '#小程序://奈雪的茶/奈雪小程序',
  },
  {
    keywords: ['库迪', 'COTTI'],
    brandName: '库迪咖啡',
    appid: 'wx1234567890abcdef',
    path: 'pages/index/index',
    shortLink: '#小程序://库迪咖啡/库迪小程序',
  },
  {
    keywords: ['茶百道', 'ChaPanda'],
    brandName: '茶百道',
    appid: 'wx1234567890abcdef',
    path: 'pages/index/index',
    shortLink: '#小程序://茶百道/茶百道小程序',
  },
]

export function matchBrand(shopName: string): BrandRoute | undefined {
  return BRAND_LIBRARY.find((brand) =>
    brand.keywords.some((kw) => shopName.toLowerCase().includes(kw.toLowerCase()))
  )
}
