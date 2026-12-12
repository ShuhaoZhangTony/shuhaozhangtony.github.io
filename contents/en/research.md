When a model calls a tool, generation pauses until the result arrives. Releasing the model’s cached state lets a queued request start sooner, but the original request may have to repeat work when the tool returns. How much time does each request gain or lose?

<div class="system-map" aria-label="Does a faster step shorten the whole task?">
  <div class="map-core"><span class="eyebrow">DATA-INTENSIVE SYSTEMS</span><h3>Does a faster step shorten the whole task?</h3></div>
  <div class="map-connector">Operations, state, and requests</div>
  <div class="module-grid">
    <div><h3>Dependency-driven execution</h3><p>What can run now?</p><span>Identify which operations must wait for data and which are waiting because of a scheduling choice.</span></div>
    <div><h3>State maintenance and reuse</h3><p>What can we reuse?</p><span>Compare the cost of validating or moving saved state with the cost of recomputing it.</span></div>
    <div><h3>Online service control</h3><p>Which request should run next?</p><span>Account for the cost of resuming a paused request and the time other requests spend in the queue.</span></div>
  </div>
</div>

### Future work · Delays and scheduling in multi-turn inference

We plan to trace dependencies across retrieval, tool calls, and generation in SAGE and match them to batching and cache events in GenNova. We want to understand how delays propagate along the critical path. In distributed inference, when is moving state faster than recomputing it, and how much of the transfer can overlap with computation?
