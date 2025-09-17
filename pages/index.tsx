import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>Didgar — تحلیل ویدئوهای آموزشی (MVP)</title>
        <meta name="description" content="MVP for multimodal educational video analytics" />
      </Head>
      <main className="container py-12">
        <h1 className="text-3xl font-semibold mb-4">دیدگر — تحلیل ویدئوهای آموزشی (MVP)</h1>
        <p className="mb-6">این یک اسکلت اولیهٔ پروژه است: Next.js + TypeScript + Tailwind آمادهٔ دیپلوی روی Vercel.</p>

        <section className="bg-sky-50 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-medium mb-2">قدم‌های بعدی (برای توسعه‌دهنده)</h2>
          <ol className="list-decimal list-inside space-y-1">
            <li>تنظیم S3-compatible storage و متادیتا API</li>
            <li>پیاده‌سازی صفحات Upload, Processing, Timeline, Report</li>
            <li>اتصال به job queue و وبهوک‌ها</li>
          </ol>
        </section>

        <div className="mt-6">
          <Link href="/health"><a className="inline-block mt-4 px-4 py-2 rounded bg-sky-500 text-white">بررسی سلامت</a></Link>
        </div>
      </main>
    </>
  )
}
