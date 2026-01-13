import Link from 'next/link';
import Head from 'next/head';
import Layout from '../../components/layout';
export default function FirstPost() {
  return (
    <Layout>
      <Head>
        <title>First Page</title>
        <h1>First Page</h1>
        <h2>
          <Link href='/'>~ Back to Home</Link>
        </h2>
      </Head>
    </Layout>
  );
}
