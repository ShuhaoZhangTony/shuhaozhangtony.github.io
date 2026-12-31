# 华中科技大学张书豪课题组

<h2 id="research-group">大模型推理系统</h2>

华中科技大学计算机科学与技术学院张书豪课题组依托[集群与网格计算湖北省重点实验室（CGCL）](https://grid.hust.edu.cn/sysgk/zzjg.htm)。我们研究并行执行、状态管理和大模型推理，开发了面向昇腾处理器的推理引擎 [GenNova](https://gennova.sage.org.ai/)，并与开源社区共同维护 [vLLM-HUST](https://vllm-hust.sage.org.ai/)。

[大模型推理系统专题主页 →](llm-inference/) · [LLM Inference Systems at HUST →](llm-inference/en/)

The **Shuhao Zhang Research Group** at Huazhong University of Science and Technology (HUST) works on LLM inference at the Cluster and Grid Computing Lab (CGCL). We develop GenNova and co-maintain vLLM-HUST. Our projects include BidKV for KV cache scheduling and LatchMoE for MoE expert offloading.

<h3 id="bidkv">BidKV · KV 缓存不足时，先暂停哪个请求？</h3>

多个请求共享一段前缀时，即使暂停了最长的请求，共享的缓存也可能无法释放。我们设计的 BidKV 会估算暂停每个请求能腾出多少空间，再根据执行进度和此前的中断次数估计恢复代价，据此决定先暂停谁。论文在 vLLM 和 SGLang 上验证了这一调度方法。

[BidKV: Utility-Guided Preemption Scheduling for KV-Pressure LLM Serving](https://sc26.conference-program.com/presentation/?id=pap1108&sess=sess210) · SC 2026  
陈彦博（Yanbo Chen）、王明琪（Mingqi Wang）、张书豪（Shuhao Zhang，通讯作者）、廖小飞（Xiaofei Liao）、金海（Hai Jin）

[论文全文](contents/research_papers/2026/2026_bidkv_sc_2026.pdf) · [CGCL 论文代码](https://github.com/CGCL-codes/BidKV) · [vLLM-HUST 昇腾适配（存档）](https://github.com/vLLM-HUST/vllm-ascend-hust-bidkv)

<h3 id="latchmoe">LatchMoE · 显存放不下所有专家权重，推理如何继续？</h3>

混合专家模型（MoE）每次计算只用到一部分专家。课题组的 LatchMoE 项目在设备上保留有限的权重槽位，把其余权重放在主机内存中。路由选中的专家如果已经在显存里就直接复用，否则再调入。这样可以在换入不同专家时保持槽位地址稳定，兼顾按需加载和计算图重放。

李昶吾、陈德斌在张书豪指导下，为 vLLM-HUST 实现了 [LatchMoE 专家权重卸载插件](https://vllm-hust.sage.org.ai/plugins.html#latchmoe)。

[GPU 实现](https://github.com/Li-changwu/LatchMoE-GPU) · [课题组其他研究系统](systems.html)

## 科研与工程训练

- **执行优化**。给定一组事务，怎样找出可以并发执行的读写操作？
- **状态优化**。索引更新后，验证一条历史搜索路径比重新搜索便宜吗？
- **控制优化**。让一个请求提前开始解码，会缩短完成时间，还是把等待推迟到下一次合批？

实验中，我们固定输入和结果要求，每次改变一个调度决策，逐请求比较排队、执行和恢复时间。

<figure class="training-figure"><img src="static/assets/img/research-engineering-closed-loop.svg" alt="科研与工程协作流程：方向指导、问题与实验设计、系统实现、质量保障以及应用反馈"><figcaption>以共同的系统实现与实验结果连接科研训练和工程训练。</figcaption></figure>

[IntelliStream 主页](https://lab.sage.org.ai/#hust) · [社区成员](https://lab.sage.org.ai/members/) · [开源组织](https://github.com/intellistream) · [科研—工程协作模式](research-engineering-closed-loop.html)

## 招生与合作

长期招收对系统研究与工程实现感兴趣的 **硕士、博士和长期实习生**。学生可以从任务调度、动态数据与检索、外部记忆、推理服务或状态迁移等方向切入。欢迎分布式系统、操作系统、编译、体系结构及 GPU／异构优化背景的同学。

**学生申请**：请附简历、研究或项目经历、代码链接，以及希望开展的 1–2 个问题。

在华中科技大学招生系统中，请选择“计算机系统结构”研究方向。

**研究与产业合作**：欢迎围绕国产算力推理优化、智能体系统组件、动态数据评测与应用验证展开合作。来信可简述应用需求、现有硬件与负载、希望改善的指标。

**联系：** [shuhao_zhang@hust.edu.cn](mailto:shuhao_zhang@hust.edu.cn)
