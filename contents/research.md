以检索增强生成为例，检索和推理之间有执行依赖，数据更新会影响检索结果，突发请求又可能耗尽缓存。我们研究如何安排各阶段的执行、复用仍然有效的结果，并减少请求等待时间。

<div class="system-map" aria-label="研究方向：任务执行、信息维护与在线服务调控">
  <div class="map-core"><span class="eyebrow">DATA-INTENSIVE SYSTEMS</span><h3>动态环境下的数据密集型系统</h3><p>面向任务、信息与资源的持续变化</p></div>
  <div class="map-connector">研究问题</div>
  <div class="module-grid">
    <div><h3>依赖驱动的任务执行</h3><p>多阶段推理<br>并发与异构执行</p><span>识别任务之间真正的依赖，根据负载和硬件选择合适的执行方式</span></div>
    <div><h3>持续变化信息的维护与复用</h3><p>动态数据与检索<br>历史结果与外部记忆</p><span>降低持续更新的维护成本，并判断哪些历史信息值得继续使用</span></div>
    <div><h3>资源约束下的在线服务调控</h3><p>容量与负载变化<br>恢复与状态迁移</p><span>在资源紧张或配置变化时调整请求和状态，使服务持续稳定运行</span></div>
  </div>
  <div class="map-connector">在研系统</div>
  <div class="integration-grid">
    <div><span class="eyebrow">MECHANISMS</span><h3>ECPA · 机制契约与组合</h3><p>统一扩展的声明、接入、验证、隔离与退出，使不同优化机制能够安全组合。</p></div>
    <div><span class="eyebrow">STATE</span><h3>StateAxis · 状态原生执行</h3><p>统一状态的所有权、布局、访问、迁移与生命周期，使执行和服务共享一致的状态基础。</p></div>
  </div>
  <div class="map-support"><strong>共享支撑：</strong>工作负载、基准、性能剖析、故障注入与回归验证</div>
  <div class="map-application"><h3>大模型推理系统</h3><p>GenNova · 昇腾原生推理引擎<br>vLLM-HUST · 硬件适配、插件集成与评测</p></div>
</div>


[代表机制、系统实现与论文 →](systems.html)
