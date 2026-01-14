import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">

      {/* 🔵 BARRA SUPERIOR AZUL (CUMBRE) */}
      <div className="flex h-20 shrink-0 items-center rounded-lg bg-blue-500 p-4 md:h-52">
        <AcmeLogo />
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="mt-4 flex grow flex-col gap-4 md:flex-row">

        {/* 🟦 BLOQUE IZQUIERDO */}
        <div className="flex flex-col justify-center gap-6 rounded-lg bg-gray-50 px-6 py-10 md:w-2/5 md:px-20">

          {/* ETIQUETA TECNOLOGIA WEB */}
          <div className="flex flex-col gap-2">

            {/* 🔺 TRIÁNGULO GRANDE ARRIBA */}
            <div className="w-0 h-0 
              border-l-[14px] border-r-[14px] border-b-[16px] 
              border-transparent border-b-black"
            />

            {/* 🖤 BARRA NEGRA */}
            <div className="bg-black px-4 py-1 min-w-[280px]">
              <span className="text-blue-600 font-semibold">
                Tecnologia Web
              </span>
            </div>

          </div>

          {/* TEXTO PRINCIPAL */}
          <p className="text-xl text-gray-800 md:text-3xl md:leading-normal">
            Bienvenidos Tecnologia Web Este es el ejemplo del{' '}
            <a
              href="https://nextjs.org/learn/"
              className="text-blue-600 hover:underline"
            >
              curso Next.js Learn
            </a>
            , ofrecido por Vercel.
          </p>

          {/* BOTÓN */}
          <Link
            href="/login"
            className="flex items-center gap-5 self-start rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 md:text-base"
          >
            <span>Acceso</span>
            <ArrowRightIcon className="w-5 md:w-6" />
          </Link>

        </div>

        {/* 🟩 BLOQUE DERECHO */}
        <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">

          <Image
            src="/hero-desktop.png"
            width={1000}
            height={760}
            className="hidden md:block"
            alt="Dashboard desktop"
            priority
          />

          <Image
            src="/hero-mobile.png"
            width={560}
            height={620}
            className="block md:hidden"
            alt="Dashboard mobile"
            priority
          />

        </div>

      </div>
    </main>
  );
}
