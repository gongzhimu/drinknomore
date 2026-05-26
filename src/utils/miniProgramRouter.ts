import { matchBrand } from './brandLibrary'
import type { Shop } from '@/types'

const MEITUAN_APPID = 'wxde8ac0a21135c07d'
const MEITUAN_PATH = 'pages/index/index'

export interface MiniProgramLink {
  type: 'brand' | 'meituan'
  brandName?: string
  schemeUrl: string
  shortLink: string
  h5Fallback: string
}

export function resolveMiniProgramLink(shop: Shop): MiniProgramLink {
  const brand = matchBrand(shop.name)

  if (brand) {
    return {
      type: 'brand',
      brandName: brand.brandName,
      schemeUrl: `weixin://dl/business/?appid=${brand.appid}&path=${encodeURIComponent(brand.path)}&env_version=release`,
      shortLink: brand.shortLink,
      h5Fallback: `https://www.${brand.brandName.includes('瑞幸') ? 'luckincoffee' : 'weixin.qq.com'}.com/`,
    }
  }

  const encodedName = encodeURIComponent(shop.name)
  const queryStr = encodeURIComponent(`search=${encodedName}`)

  return {
    type: 'meituan',
    schemeUrl: `weixin://dl/business/?appid=${MEITUAN_APPID}&path=${encodeURIComponent(MEITUAN_PATH)}&query=${queryStr}&env_version=release`,
    shortLink: `#小程序://美团外卖/Maimai?query=${queryStr}`,
    h5Fallback: `https://i.waimai.meituan.com/openh5/order?search=${encodedName}`,
  }
}

export function openMiniProgram(shop: Shop): void {
  const link = resolveMiniProgramLink(shop)

  const isMobile = /Android|iPhone|iPad|iPod|HarmonyOS/i.test(navigator.userAgent)

  if (isMobile) {
    window.location.href = link.schemeUrl

    const fallbackTimer = setTimeout(() => {
      window.location.href = link.h5Fallback
    }, 2500)

    window.addEventListener('blur', () => {
      clearTimeout(fallbackTimer)
    }, { once: true })
  } else {
    window.open(link.h5Fallback, '_blank')
  }
}
