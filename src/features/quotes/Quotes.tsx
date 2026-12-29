import type { JSX } from "react"
import { useState } from "react"
import styles from "./Quotes.module.css"
import { useGetQuotesQuery } from "./quotesApiSlice"

const options = [5, 10, 20, 30]

export const Quotes = (): JSX.Element | null => {
  const [numberOfQuotes, setNumberOfQuotes] = useState(10)
  // Using a query hook automatically fetches data and returns query values
  const { data, isError, isLoading, isSuccess, refetch } =
    useGetQuotesQuery(numberOfQuotes)

  const selector = (
    <>
      <h3 id="quotes-quantity-label">Select the Quantity of Quotes to Fetch:</h3>
      <select
        className={styles.select}
        aria-labelledby="quotes-quantity-label"
        value={numberOfQuotes}
        onChange={e => {
          setNumberOfQuotes(Number(e.target.value))
        }}
      >
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </>
  )

  if (isError) {
    return (
      <div className={styles.container}>
        <h1>There was an error!!!</h1>
        {selector}
        <button
          type="button"
          onClick={() => {
            void refetch()
          }}
        >
          Retry
        </button>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    )
  }

  if (isSuccess) {
    return (
      <div className={styles.container}>
        {selector}
        {data.quotes.map(({ author, quote, id }) => (
          <blockquote key={id}>
            &ldquo;{quote}&rdquo;
            <footer>
              <cite>{author}</cite>
            </footer>
          </blockquote>
        ))}
      </div>
    )
  }

  return null
}
