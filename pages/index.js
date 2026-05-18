import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import { getSortedPostsData } from '../lib/posts'
import Link from 'next/link';
import Date from '../components/date';


export async function getStaticProps() {
  const posts = await getSortedPostsData()

  return {
    props: {
      posts
    }
  }
}

export function Page({ posts }) {
  return posts.map(p => <div key={p.id}>{p.title}</div>)
}

export default function Home({ posts }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>

      <section className={utilStyles.headingMd}>
        <p>[ああああああああああああああああああ]</p>

        <ul>
          {posts.map(({ id, title, date }) => (
            <li key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}