import DiscountForm from '@/components/admin/DiscountForm'

export const metadata = { title: 'নতুন ডিসকাউন্ট — শিকড় বাকড়' }

export default function NewDiscountPage() {
  return (
    <div className="p-4 md:p-8 max-w-2xl">
      <h1 className="text-xl font-bold text-white mb-6">নতুন ডিসকাউন্ট তৈরি করুন</h1>
      <DiscountForm />
    </div>
  )
}
