import { useState } from 'react'
import { Shield, Sparkles, Link, Search, FileText, CheckCircle, AlertCircle } from 'lucide-react'

function App() {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [trigger, setTrigger] = useState(null)
  const [hee, setHee] = useState(null)

  const handleLink = () => {

  }

  const handleTitle = () => {

  }

  return (
    <div className='container mx-auto p-4 flex flex-col items-center py-20'>
      <div className='flex flex-col items-center gap-4'>
        <div className="flex items-center justify-center gap-5">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <Sparkles className="h-6 w-6 text-amber-500" />
        </div>
        <h1 className='text-5xl font-bold bg-gradient-to-r from-blue-400 to-indigo-800 bg-clip-text text-transparent leading-tight'>Deteksi Berita Hoax</h1>
        <h2 className='font-semibold text-xl text-center max-w-3xl'>Platform AI canggih untuk memverifikasikan keaslian berita dengan teknologi analisis mendalam</h2>
        <span className="flex items-center gap-2 text-sm text-black/60">
          <span className='w-[10px] h-[10px] bg-green-500 rounded-full animate-pulse'></span>
          <span>Powered by BERT</span>
        </span>
      </div>
      <div className="flex flex-col items-center mt-8 gap-5 w-[700px]">
        <div className=" w-full border border-gray-200 rounded-lg p-6 bg-white shadow-2xl space-y-4 overflow-hidden">
          <div className="flex gap-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
              <Link className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <h3 className='font-semibold'>Analisis dari Link Berita</h3>
              <span className='text-sm'>Masukkan URL berita untuk verifikasi otomatis</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="relative grow">
              <input className='w-full h-full pl-10 rounded-xl shadow-sm focus:shadow-xl transition-all duration-300' type="text" value={url} onChange={e => setUrl(e.target.value)} />
              <Search className='h-4 w-4 text-slate-400 absolute top-1/2 left-4 -translate-y-1/2' />
            </div>
            <button className='cursor-pointer py-3 px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 rounded-xl font-semibold' onClick={handleLink}>
              Analisis Link
            </button>
          </div>
          {
            trigger !== null && (
              <div className="flex gap-5 mt-10 p-5 shadow-xl rounded-lg">
                <div className={`${trigger ? 'bg-emerald-200' : 'bg-red-200'} p-2 h-12 w-12 rounded-full`}>
                  {trigger ? <CheckCircle className='h-full w-full text-emerald-600  '/> : <AlertCircle className='h-6 w-6 text-red-600' />}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-3 items-center">
                    {
                      trigger ? (
                        <span className='px-4 py-2 text-white font-semibold bg-green-600 rounded-lg'>✓ Berita Asli</span>
                      ) : <span className='px-4 py-2 text-white font-semibold bg-red-600 rounded-lg uppercase'>⚠ Kemungkinan Hoax</span>
                    }
                    <span className='text-sm px-3 py-1 bg-slate-200 rounded-full'>Kepercayaan: <span className='font-bold text-lg'>55%</span></span>
                  </div>
                  {
                    trigger ? <p className='text-sm'>Link ini mengarah ke sumber berita terpercaya dengan riwayat faktual yang baik dan kredibilitas tinggi.</p> : <p className='text-sm'>Link ini mengarah ke website yang sering menyebarkan informasi yang tidak terverifikasi dan berpotensi menyesatkan.</p>
                  }
                </div>
              </div>
            )
          }
        </div>
        <div className=" w-full border border-gray-200 rounded-lg p-6 bg-white shadow-2xl space-y-4">
          <div className="flex gap-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <h3 className='font-semibold'>Analisis dari Judul Berita</h3>
              <span className='text-sm'>Masukkan judul berita untuk deteksi clickbait</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="relative grow">
              <input className='w-full h-full pl-10 rounded-xl shadow-sm focus:shadow-xl transition-all duration-300' type="text" value={title} onChange={e => setTitle(e.target.value)} />
              <FileText className='h-4 w-4 text-slate-400 absolute top-1/2 left-4 -translate-y-1/2' />
            </div>
            <button className='cursor-pointer py-3 px-5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 rounded-xl font-semibold' onClick={handleLink}>
              Analisis Link
            </button>
          </div>
          {
            hee !== null && (
              <div className="flex gap-5 mt-10 p-5 shadow-xl rounded-lg">
                <div className={`${hee ? 'bg-emerald-200' : 'bg-red-200'} p-2 h-12 w-12 rounded-full`}>
                  {hee ? <CheckCircle className='h-full w-full text-emerald-600  '/> : <AlertCircle className='h-6 w-6 text-red-600' />}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-3 items-center">
                    {
                      hee ? (
                        <span className='px-4 py-2 text-white font-semibold bg-green-600 rounded-lg'>✓ Berita Asli</span>
                      ) : <span className='px-4 py-2 text-white font-semibold bg-red-600 rounded-lg uppercase'>⚠ Kemungkinan Hoax</span>
                    }
                    <span className='text-sm px-3 py-1 bg-slate-200 rounded-full'>Kepercayaan: <span className='font-bold text-lg'>55%</span></span>
                  </div>
                  {
                    hee ? <p className='text-sm'>Link ini mengarah ke sumber berita terpercaya dengan riwayat faktual yang baik dan kredibilitas tinggi.</p> : <p className='text-sm'>Link ini mengarah ke website yang sering menyebarkan informasi yang tidak terverifikasi dan berpotensi menyesatkan.</p>
                  }
                </div>
              </div>
            )
          }
        </div>
        <div className="flex gap-5 bg-gradient-to-r from-amber-50 to-orange-50 w-full p-6 rounded-lg shadow-lg">
          <div className="bg-amber-100 h-12 w-12 p-3 rounded-full">
            <AlertCircle className='text-red-600' />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className='text-amber-800 font-bold'>Penting untuk diperhatikan!</h3>
            <p className='text-sm'>Hasil analisis ini bersifat indikatif dan menggunakan teknologi AI untuk memberikan prediksi berdasarkan pola data. Selalu lakukan verifikasi silang dengan sumber berita terpercaya dan resmi sebelum menyebarkan informasi.</p>
          </div>
        </div>
      </div> 
    </div>
  )
}

export default App
