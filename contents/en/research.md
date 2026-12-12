<details class="sheet"><summary>Future work · Delays in multi-turn inference</summary>

When a model calls a tool, generation pauses until the result arrives. Releasing the model’s cached state lets a queued request start sooner, but the original request may have to repeat work when the tool returns. How much time does each request gain or lose?

We plan to trace dependencies across retrieval, tool calls, and generation in SAGE and match them to batching and cache events in GenNova. We want to understand how delays propagate along the critical path. In distributed inference, when is moving state faster than recomputing it, and how much of the transfer can overlap with computation?

</details>
