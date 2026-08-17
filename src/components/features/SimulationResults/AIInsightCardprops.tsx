import{useEffect,useRef,useState}from'react'
import Skeleton from 'react-loading-skeleton'
import { useInsight } from '../../../Hooks/useinsight'
import { Error } from '../Insights/Error'
import { Content } from '../Insights/Content'
import { askAI } from '../../../services/aiServices'
import 'react-loading-skeleton/dist/skeleton.css'
import ReactMarkdown from'react-markdown'
interface AIInsightCardProps {
  simulationId: string
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)

  const [question, setQuestion] = useState('')
  console.log("SIMULATION ID",simulationId)

const [messages, setMessages] = useState<
{ question: string; answer: string }[]
>(()=>{
  if (!simulationId) return []

  const saved = localStorage.getItem(`planejai-chat-$ {simulationId}`)
  if (!saved) return []

  try{
    return JSON.parse(saved)
  } catch {
    return []
  }
})
    

const chatRef = useRef<HTMLDivElement>(null)

useEffect(() => {
  chatRef.current?.scrollTo({
    top: chatRef.current.scrollHeight,
    behavior: 'smooth',
  })
}, [messages])

useEffect(()=>{
  if(!simulationId) return

  console.log("salvando chat:",{
    simulationId,
    messages
  })
  localStorage.setItem(`planejai-chat-${simulationId}`,
    JSON.stringify(messages)
  )
},[messages,simulationId])

 return (
    <div className="bg-card order-2 rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <div className="mb-3 flex items-center gap-1.5">
        <span>✨</span>
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">
          Insight Financeiro Personalizado
        </span>
      </div>

      {isLoading && (
        <div className="flex">
          <Skeleton
            count={10.5}
            baseColor="var(--color-skeleton-base)"
            highlightColor="var(--color-skeleton-highlight)"
            className="mb-3 flex rounded-lg"
            containerClassName="flex-1"
            inline
          />
        </div>
      )}
      {isLoading && <p>Caregando...</p>}
      {!isLoading && error && (
        <Error
          simulationId={simulationId}
          message={error}
          onRetry={() =>{
             fetchInsight(simulationId)}
          }
        />
      )}
      {!isLoading && insight && !error && <Content
       insight={insight} />}

       <div className="mt-6 ">
 <div
  ref={chatRef}
  className="max-h-96 overflow-y-auto space-y-3"
>
  {messages.map((message, index) => (
    <div key={index} className="space-y-2">
      <div className="rounded-lg bg-primary/10 p-3">
        <strong>Você:</strong>
        <p>{message.question}</p>
      </div>

      <div className="rounded-lg bg-muted p-3">
        <strong>Educador Financeiro:</strong>
        <ReactMarkdown>
          {message.answer}
        </ReactMarkdown>
      </div>
    </div>
  ))}
</div>
</div>

<div className="mt-6 flex gap-2">
  <input
    type="text"
    value={question}
    onChange={(e) => setQuestion(e.target.value)}
    placeholder="Digite sua pergunta..."
    className="flex-1 rounded-lg border px-4 py-2"
  />

  <button
    type="button"
    className="rounded-lg bg-primary px-4 py-2 text-white"
   onClick={async () => {
  if (!question.trim()) return

  const userQuestion = question

  setQuestion('')

  setMessages((prev) => [
    ...prev,
    {
      question: userQuestion,
      answer: 'Pensando...',
    },
  ])

  try {
    const answer = await askAI(userQuestion)

    setMessages((prev) => {
      const updated = [...prev]
      updated[updated.length - 1].answer = answer
      return updated
    })
  } catch (error) {
    setMessages((prev) => {
      const updated = [...prev]
      updated[updated.length - 1].answer =
        'Não foi possível obter uma resposta da IA.'
      return updated
    })
  }
}}

  >
    Perguntar
  </button>
</div>

</div>


 
  )
}


