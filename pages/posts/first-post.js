import Link from 'next/link';
import Head from 'next/head';
import Layout from '../../components/layout';
import Script from 'next/script';
export default function FirstPost() {
  return (
    <Layout>
      <Head>
        <title>First Page</title>

        <Script
          src='https://connect.facebook.net/en_US/sdk.js'
          strategy='lazyOnload'
          onLoad={() =>
            console.log(`script loaded correctly, window.FB has been populated`)
          }
        ></Script>
      </Head>
      <h1>First Page</h1>
      <h2>
        <Link href='/'> Back to Home</Link>
      </h2>
    </Layout>
  );
}
