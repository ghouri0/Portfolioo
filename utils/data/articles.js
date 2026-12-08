export const articles = [
  {
    slug: "reliable-marketplace-payments-stripe-connect",
    category: "Payments / Backend",
    title: "Building Reliable Marketplace Payments with Stripe Connect",
    excerpt:
      "A marketplace checkout is more than one successful charge. Here is how to model seller allocations, payment state and webhook updates so the product stays in sync.",
    coverImage: "/image/projects/craftnest.png",
    readTime: "6 min read",
    tags: ["Stripe Connect", "Node.js", "MongoDB"],
    relatedProject: "CraftNest",
    introduction:
      "In a multi-vendor marketplace, one customer order can involve several sellers, separate fulfillment timelines and different payout outcomes. Treating the checkout as a single boolean such as paid or unpaid makes those cases hard to reason about.",
    sections: [
      {
        heading: "Model the order and the money separately",
        paragraphs: [
          "Keep the customer order, payment attempt and seller allocations as related but distinct records. An order describes what the customer bought; a payment attempt records the provider interaction; allocations describe how the order value is attributed to each seller.",
          "This gives the application a clear place to represent partial failures, refunds and fulfillment progress. It also makes the UI a projection of trusted server-side state rather than a source of payment truth.",
        ],
        points: [
          "Store amounts in the currency's smallest unit and keep the currency alongside each amount.",
          "Use explicit states for payment, fulfillment and payout instead of one overloaded status.",
        ],
      },
      {
        heading: "Let verified webhooks move payment state",
        paragraphs: [
          "A browser redirect is not proof that a charge succeeded. Verify the provider's webhook signature, record the event and make the handler idempotent so retries cannot apply the same transition twice.",
          "Webhook delivery can be delayed or arrive out of order. Store event identifiers, reject invalid state transitions and provide a reconciliation path for records that remain pending longer than expected.",
        ],
      },
      {
        heading: "Choose a supported funds flow",
        paragraphs: [
          "Stripe Connect offers different charge and transfer patterns with different responsibilities, timing and availability. Choose the flow that matches the marketplace's country, connected-account setup and refund requirements.",
          "A delayed release is not automatically legal escrow. Keep any delivery-based payout rule within the provider's supported terms and get appropriate legal guidance before describing funds as escrow.",
        ],
      },
    ],
  },
  {
    slug: "reliable-realtime-chat-socketio",
    category: "Real-time / Node.js",
    title: "Making Real-Time Chat Reliable with Socket.IO",
    excerpt:
      "WebSockets make messages feel instant, but reconnects and duplicate events are normal. A few server-side rules turn a live demo into a dependable chat feature.",
    coverImage: "/image/projects/modelhaus.png",
    readTime: "5 min read",
    tags: ["Socket.IO", "Node.js", "WebSockets"],
    relatedProject: "Modelhaus",
    introduction:
      "A socket connection is a transport, not a message database. For a useful chat experience, the server needs to decide who can speak, persist accepted messages and help clients recover after a connection drops.",
    sections: [
      {
        heading: "Authorize every conversation on the server",
        paragraphs: [
          "Authenticate the connection, then verify conversation membership for each message or subscription event. Never trust a client-provided room name as proof of access.",
          "Keep authorization in a shared server-side helper so sending, joining and reading history all apply the same membership rules.",
        ],
      },
      {
        heading: "Persist before broadcasting",
        paragraphs: [
          "Validate the payload, save the message and assign it a durable identifier before broadcasting it to the conversation. Acknowledging the client after persistence makes retries safe to reason about.",
          "Give each client-generated send a stable idempotency key. If the acknowledgement is lost and the client retries, the server can return the original message rather than creating a duplicate.",
        ],
      },
      {
        heading: "Treat reconnect as a sync, not a reset",
        paragraphs: [
          "Mobile networks routinely suspend and restore connections. On reconnect, fetch messages newer than the client's last confirmed cursor, then resume live events. This closes the gap between the last event received and the new socket session.",
          "Typing and presence can be ephemeral; messages and read state usually cannot. Separating those two kinds of events keeps recovery simple and avoids pretending that a socket was always connected.",
        ],
      },
    ],
  },
  {
    slug: "useful-ai-trip-planning-openai",
    category: "AI / Product engineering",
    title: "Adding Useful AI to a Trip Planner",
    excerpt:
      "An AI itinerary is most helpful when it gives travelers a strong first draft while leaving prices, availability and final choices to trusted sources and people.",
    coverImage: "/image/projects/tripmind.png",
    readTime: "5 min read",
    tags: ["OpenAI", "Next.js", "Product design"],
    relatedProject: "TripMind",
    introduction:
      "Trip planning combines preferences, time, location and a budget. A language model can help turn that context into a coherent draft, but the product still needs predictable data boundaries and clear user control.",
    sections: [
      {
        heading: "Use AI for suggestions, not live facts",
        paragraphs: [
          "Ask the model to propose an itinerary from the traveler's preferences, then use trusted travel or map services for current prices, opening hours and availability. Keep those live facts out of free-form model guesses.",
          "Label generated recommendations as suggestions and let travelers edit, remove or replace each stop. A good planner shortens the blank-page work without hiding how the plan was created.",
        ],
      },
      {
        heading: "Validate structured output before rendering",
        paragraphs: [
          "Request a small, explicit schema for the plan: day, time range, location, activity and a short reason. Parse and validate the response on the server before it reaches the interface.",
          "Handle missing fields and invalid locations as ordinary outcomes. If generation times out or returns unusable data, preserve the user's inputs and offer a retry or a simple manual planning path.",
        ],
      },
      {
        heading: "Protect privacy and keep the user in charge",
        paragraphs: [
          "Keep provider keys on the server, send only the context needed for the task and avoid logging sensitive trip details. Add request limits and a clear loading state so a slow model does not make the entire planner feel stuck.",
          "The model can organize options; the traveler should remain in control of bookings, spending and sharing. That boundary makes the feature more transparent and easier to trust.",
        ],
      },
    ],
  },
];
