import type { Lang } from "./types";

/** Fixed "now" for the prototype: 2 Dec 2026, 12:00 Asia/Dubai. */
export const NOW = new Date("2026-12-02T12:00:00+04:00");

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function formatIsoDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function listedDate(daysAgo: number, lang: Lang): string {
  const date = new Date(NOW.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dubai",
  }).format(date);
}

export function confirmedDate(hoursAgo: number, lang: Lang): string {
  const date = new Date(NOW.getTime() - hoursAgo * 60 * 60 * 1000);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Dubai",
  }).format(date);
}

function arDays(n: number): string {
  if (n === 1) return "يوم واحد";
  if (n === 2) return "يومين";
  if (n <= 10) return `${n} أيام`;
  return `${n} يوماً`;
}

export function dayCountPhrase(days: number, lang: Lang): string {
  if (lang === "en") return days === 1 ? "1 day" : `${days} days`;
  return arDays(days);
}

export function listedAgo(days: number, lang: Lang): string {
  if (lang === "en") {
    if (days <= 0) return "today";
    if (days === 1) return "yesterday";
    if (days < 30) return `${days} days ago`;
    const months = Math.max(1, Math.round(days / 30));
    return months === 1 ? "1 month ago" : `${months} months ago`;
  }
  if (days <= 0) return "اليوم";
  if (days === 1) return "أمس";
  if (days === 2) return "قبل يومين";
  if (days < 30) return days <= 10 ? `قبل ${days} أيام` : `قبل ${days} يوماً`;
  const months = Math.max(1, Math.round(days / 30));
  if (months === 1) return "قبل شهر";
  if (months === 2) return "قبل شهرين";
  if (months <= 10) return `قبل ${months} أشهر`;
  return `قبل ${months} شهراً`;
}

export function listedLabel(days: number, lang: Lang): string {
  const ago = listedAgo(days, lang);
  return lang === "en" ? `Listed ${ago}` : `أُدرج ${ago}`;
}

function hourPhrase(hours: number, lang: Lang): string {
  if (lang === "en") return `${hours}h ago`;
  if (hours === 1) return "قبل ساعة";
  if (hours === 2) return "قبل ساعتين";
  if (hours <= 10) return `قبل ${hours} ساعات`;
  return `قبل ${hours} ساعة`;
}

export function confirmedRelative(hours: number, lang: Lang): { tone: "ok" | "warn"; text: string } {
  if (hours <= 0) {
    return {
      tone: "ok",
      text: lang === "en" ? "Confirmed available just now" : "تم تأكيد التوفر الآن",
    };
  }
  const days = Math.floor(hours / 24);
  if (days >= 7) {
    return {
      tone: "warn",
      text:
        lang === "en"
          ? `Not re-confirmed for ${dayCountPhrase(days, lang)}`
          : `لم يُعاد تأكيده منذ ${arDays(days)}`,
    };
  }
  if (hours < 24) {
    return {
      tone: "ok",
      text:
        lang === "en"
          ? `Confirmed available ${hourPhrase(hours, lang)}`
          : `تم تأكيد التوفر ${hourPhrase(hours, lang)}`,
    };
  }
  if (days === 1) {
    return {
      tone: "ok",
      text: lang === "en" ? "Confirmed available yesterday" : "تم تأكيد التوفر أمس",
    };
  }
  return {
    tone: "ok",
    text:
      lang === "en"
        ? `Confirmed available ${days} days ago`
        : `تم تأكيد التوفر قبل ${days} ${days <= 10 ? "أيام" : "يوماً"}`,
  };
}

export function shortAgo(hours: number, lang: Lang): string {
  if (hours <= 0) return lang === "en" ? "Just now" : "الآن";
  if (hours < 24) return hourPhrase(hours, lang);
  const days = Math.floor(hours / 24);
  if (days === 1) return lang === "en" ? "Yesterday" : "أمس";
  if (lang === "en") return `${days} days ago`;
  if (days === 2) return "قبل يومين";
  if (days <= 10) return `قبل ${days} أيام`;
  return `قبل ${days} يوماً`;
}

export function bedsLabel(n: number, lang: Lang): string {
  if (lang === "en") return n === 1 ? "1 bed" : `${n} beds`;
  if (n === 1) return "غرفة واحدة";
  if (n === 2) return "غرفتان";
  return `${n} غرف`;
}

export function bathsLabel(n: number, lang: Lang): string {
  if (lang === "en") return n === 1 ? "1 bath" : `${n} baths`;
  if (n === 1) return "حمّام واحد";
  if (n === 2) return "حمّامان";
  return `${n} حمّامات`;
}

export function areaLabel(sqft: number, lang: Lang): string {
  const n = formatNumber(sqft);
  return lang === "en" ? `${n} sqft` : `${n} قدم²`;
}

export function chequesLabel(n: number, lang: Lang): string {
  if (lang === "en") return n === 1 ? "1 cheque" : `${n} cheques`;
  if (n === 1) return "شيك واحد";
  if (n === 2) return "شيكين";
  if (n <= 10) return `${n} شيكات`;
  return `${n} شيكاً`;
}

export function homesLabel(n: number, lang: Lang): string {
  if (lang === "en") return n === 1 ? "1 home" : `${n} homes`;
  if (n === 0) return "0 عقارات";
  if (n === 1) return "عقار واحد";
  if (n === 2) return "عقاران";
  if (n <= 10) return `${n} عقارات`;
  return `${n} عقاراً`;
}

export function ratingLabel(rating: number, reviews: number, lang: Lang): string {
  const score = rating.toFixed(1);
  const n = formatNumber(reviews);
  if (lang === "en") return `${score} · ${n} ${reviews === 1 ? "rating" : "ratings"}`;
  const unit = reviews >= 3 && reviews <= 10 ? "تقييمات" : "تقييماً";
  return `${score} · ${n} ${unit}`;
}

export function replyLabel(min: number, lang: Lang): string {
  if (lang === "en") return `Usually responds within ${min} ${min === 1 ? "minute" : "minutes"}`;
  if (min === 1) return "يرد عادة خلال دقيقة واحدة";
  if (min === 2) return "يرد عادة خلال دقيقتين";
  if (min <= 10) return `يرد عادة خلال ${min} دقائق`;
  return `يرد عادة خلال ${min} دقيقة`;
}

export function languagesLabel(lang: Lang): string {
  return lang === "ar" ? "الإنجليزية، العربية" : "English, Arabic";
}
