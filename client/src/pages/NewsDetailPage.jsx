import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, Send, ThumbsUp, User } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const NewsDetailPage = () => {
  const { id } = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const newsItems = [
    {
      id: 1,
      category: "ምስክርነት",
      title: "በእምነት የተገኘው ታላቅ የህይወት መታደስ",
      content: `ለብዙ ዓመታት በጭንቀት እና በተስፋ መቁረጥ ውስጥ ስኖር ነበር። ህይወቴ ትርጉም አጥቶብኝ፣ በጨለማ ውስጥ እንደምጓዝ ሰው ነበርኩ። 

ነገር ግን ጌታ በምህረቱ ጉብኝት አደረገልኝ። በአንድ ምሽት ወደ ቤተክርስቲያን በሄድኩበት ወቅት፣ ቃሉ ልቤን ነካው።

የጌታ ፍቅር እና ሰላም በህይወቴ ነገሰ። ከዚያን ቀን ጀምሮ ህይወቴ ሙሉ በሙሉ ተለወጠ። ይህ ታላቅ መነቃቃት በቤተክርስቲያናችን ውስጥ በማገልገል ላይ ላሉት ሁሉ ትልቅ ማበረታቻ ሆኗል።`,
      date: "Mar 09, 2026",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200",
      author: "ይሳቅ ደሳለኝ",
      readTime: "5 min"
    },
    {
      id: 2,
      category: "ስልጠና",
      title: "ለወጣቶች የሚሰጠው የክህሎት ማበልጸጊያ ስልጠና ተጀመረ",
      content: `ማዕከሉ በህንፃው ውስጥ ባዘጋጀው ዘመናዊ ክፍል ለወጣቶች የቴክኖሎጂ እና የመንፈሳዊ ህይወት ስልጠና መስጠት ጀምሯል።

ይህ ስልጠና ወጣቶችን በዘመናዊ ቴክኖሎጂ እንዲያውቁ እና በመንፈሳዊ ህይወታቸው እንዲሳደጉ ይረዳቸዋል። በማዕከሉ የሚሰጡት ትምህርቶች ለወጣቶች በጣም ጠቃሚ ናቸው።`,
      date: "Mar 08, 2026",
      image: "https://i.imgur.com/LQhpGKS.jpeg",
      author: "የወጣቶች አገልግሎት",
      readTime: "2 min"
    },
    {
      id: 3,
      category: "መርሃ-ግብር",
      title: "የወጣቶች የጸሎት ምሽት ልዩ መርሃ-ግብር",
      content: `በሚመጣው የወጣቶች አገልግሎት እና ጸሎት ልዩ የሆነ የምስጋና እና የጸሎት ምሽት ተዘጋጅቷል። 

ይህ ምሽት በእግዚአብሔር ፊት ጊዜን ለማሳለፍ፣ ለመጸለይ እና በቃሉ ለመታነፅ ልዩ እድል ነው። ሁሉም ወጣቶች በዚህ የጸጋ ጊዜ እንዲካፈሉ ተጋብዘዋል።`,
      date: "Mar 07, 2026",
      image: "https://i.imgur.com/2Dc5RVd.jpeg",
      author: "የወጣቶች ዘርፍ",
      readTime: "4 min"
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "በታላቅ አምልኮ እና ምስጋና የተከናወነ ልዩ የአምልኮ እና የጸሎት ምሽት",
      content: `ከሁለት ቀናት በፊት በማዕከላችን የተከናወነው ልዩ የአምልኮ ጊዜ በብዙ በረከት እና የምስጋና ስግደት የተሞላ ድንቅ ቆይታ ነበር። 

በእግዚአብሔር ፊት ጊዜን ለማሳለፍ፣ ለመጸለይ እና በቃሉ ለመታነፅ ልዩ እድል ነበር። ሁሉም ወጣት እና አገልጋይ በዚህ የጸጋ ጊዜ በንቃት ተሳትፏል።`,
      date: "Mar 06, 2026",
      image: "https://i.imgur.com/4OR7Exg.jpeg",
      author: "ቴክኖሎጂ ክፍል",
      readTime: "6 min"
    },
    {
      id: 5,
      category: "ትምህርት",
      title: "የመጽሐፍ ቅዱስ ጥናት ስልጠና",
      content: `ለአዳዲስ አማኞች የተዘጋጀ መሰረታዊ የክርስቲያን ህይወት ስልጠና በቅርቡ ይጀምራል።

ይህ ስልጠና የእግዚአብሔርን ቃል በጥልቀት ለመረዳት እና በመንፈሳዊ ህይወት ለማደግ ትልቅ መሰረት ይጥላል። ትምህርቱ በልምድ ካላቸው አገልጋዮች የሚሰጥ ሲሆን ለሁሉም ክፍት ነው።`,
      date: "Mar 04, 2026",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1000",
      author: "ትምህርት ዘርፍ",
      readTime: "8 min"
    },
    {
      id: 6,
      category: "መንፈሳዊ ህይወት",
      title: "በልባዊ አምልኮ እና በምልጃ የተሞላ ድንቅ ቆይታ",
      content: `ዕድሜና ጾታ ሳይለይ መላው ማህበረሰብ በአንድነት ተሰብስቦ የእግዚአብሔርን ፊት የፈለገበትና በመለኮታዊ ኃይል የታደሰበት ልዩ የአምልኮ ጊዜ ነበር።`,
      date: "መጋቢት 04, 2018",
      image: "https://i.imgur.com/RKJKZfF.jpeg",
      author: "የሚዲያ ክፍል",
      readTime: "4 min"
    },
    {
      id: 7,
      category: "ልዩ መርሃ-ግብር",
      title: "የምስጋና እና የክብር ምሽት በደመቀ ሁኔታ ተከበረ",
      content: `በዝማሬ እና በቃል የታጀበው ልዩ ፕሮግራማችን እጅግ በረከት የሞላበት እና የወጣቶች ተሳትፎ የታየበት ነበር።`,
      date: "መጋቢት 05, 2026",
      image: "https://imgur.com/83XEqX1.jpeg",
      author: "የሚዲያ ክፍል",
      readTime: "5 min"
    },
    {
      id: 8,
      category: "ትምህርት",
      title: "ራዕይን መከተልና በትውልድ ላይ ተፅዕኖ መፍጠር",
      content: `ራዕይ የነገው ማንነታችን መነጽር ነው። በዚህ ልዩ የትምህርት መርሃ-ግብር ላይ ባለራዕዩ መሪ መጋቢ (ፓስተር) ለአገልግሎታችን እና ለማህበረሰባችን ያለውን ትልቅ ራዕይ አጋርተዋል።`,
      date: "መጋቢት 04, 2026",
      image: "https://i.imgur.com/lnMY61P.jpeg",
      author: "የአመራር ዘርፍ",
      readTime: "7 min"
    }
  ]

  const article = newsItems.find(n => n.id === parseInt(id)) || newsItems[0]
  const relatedNews = newsItems.filter(n => n.id !== article.id).slice(0, 3)

  const comments = [
    { name: "ዮናስ ካሳሁን", date: "ከ 2 ሰዓት በፊት", text: "በጣም ድንቅ ዜና ነው! እግዚአብሔር ይመስገን።" },
    { name: "ሳባ ግርማ", date: "ትናንት", text: "ለዚህ አዲስ ስራ እግዚአብሔር የተመሰገነ ይሁን አሜን።" }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 space-y-12">
        <div>
          <Link to="/news" className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-6">
            <ArrowLeft className="w-3.5 h-3.5" /> ወደ ዜናዎች ተመለስ
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)] mb-3">
            <span className="text-[var(--accent-primary)]">{article.category}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
            <span>·</span>
            <span>{article.author}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-6">
            {article.title}
          </h1>

          {article.image && (
            <div className="aspect-video rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] mb-8">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1200'
                }}
              />
            </div>
          )}

          <div className="text-base leading-relaxed text-[var(--text-secondary)] whitespace-pre-line">
            {article.content}
          </div>
        </div>

        {/* Comments */}
        <section className="pt-8 border-t border-[var(--border-subtle)] space-y-6">
          <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            አስተያየቶች ({comments.length})
          </h2>

          <div className="space-y-2">
            <textarea
              placeholder="አስተያየትዎን ይጻፉ..."
              rows={3}
              className="w-full p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)] resize-none"
            />
            <div className="flex justify-end">
              <button className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity inline-flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5" /> ላክ
              </button>
            </div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {comments.map((comment, idx) => (
              <div key={idx} className="py-4 flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[var(--text-secondary)]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="font-semibold text-[var(--text-primary)]">{comment.name}</span>
                    <span className="text-[var(--text-secondary)]">{comment.date}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mb-1.5">{comment.text}</p>
                  <button className="text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" /> ወደድኩ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="pt-8 border-t border-[var(--border-subtle)]">
          <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-4">
            ተዛማጅ ዜናዎች
          </h2>
          <div className="divide-y divide-[var(--border-subtle)]">
            {relatedNews.map((news) => (
              <Link key={news.id} to={`/news/${news.id}`} className="py-3 flex items-center justify-between gap-4 group">
                <div>
                  <div className="text-sm font-semibold group-hover:text-[var(--accent-primary)] transition-colors">{news.title}</div>
                  <div className="text-xs text-[var(--text-secondary)]">{news.category} · {news.date}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default NewsDetailPage
