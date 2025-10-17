// Lê a variável de ambiente que você acabou de configurar no.env.local
const API_URL = process.env.REVIEWS_API_URL;

// 1. Função para buscar avaliações (GET)
export async function getReviews(productId: string) {
  // Endpoint: http://localhost:3000/api/reviews/XYZ123
  const res = await fetch(`${API_URL}/reviews/${productId}`);

  if (!res.ok) {
    // Trata falhas no microserviço
    console.error(
      `Falha ao buscar avaliações para ${productId}. Status: ${res.status}`
    );
    return;
  }
  return res.json();
}

// 2. Função para submeter uma nova avaliação (POST)
export async function submitReview(review: {
  productId: string;
  rating: number;
  comment: string;
  author: string;
}) {
  const res = await fetch(`${API_URL}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });

  return res.json();
}
