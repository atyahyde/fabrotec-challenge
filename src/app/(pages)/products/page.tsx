import ClientProductPage from "@/app/(pages)/products/ClientProductPage";

const ProductPage = () => {
  // render a client component; all interactivity lives there so this file can remain a server component
  return <ClientProductPage />;
};

export default ProductPage;
