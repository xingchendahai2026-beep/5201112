---
累计专注秒: 40
---
- Agent回答问题流程
  - 一般过程：输入问题——调用大模型——回答问题——返回
  - 进一步：<mark style="background-color:#fef3c7;">设置字典</mark>——输入问题——<mark style="background-color:#fef3c7;">判断问题（查询字典）</mark>——有就返回，没有再调用大模型——回答问题——返回
  - 再进一步：设置字典——输入问题——判断问题（查询字典）<mark style="background-color:#fef3c7;">（调用工具查询订单状态等信息）</mark>——有就返回，没有再调用大模型——回答问题——<mark style="background-color:#fef3c7;">将问题和答案存入字典</mark>——返回
  - 异步调用：设置字典——输入问题<mark style="background-color:#fef3c7;">（组）</mark>——<mark style="background-color:#fef3c7;">同时调用全部问题</mark>——判断问题（查询字典）（调用工具查询订单状态等信息）——有就返回，没有再调用大模型——回答问题<mark style="background-color:#fef3c7;">（等待所有问题回答完毕）</mark>——将问题和答案存入字典——返回
- AutoGent框架属于异步开发模式
  - 参考代码——`D:\AI_xiangmu\AutoGen\JupyterLab_py\源代码——修改版`
  - 必要操作
    - 2.引入预先构建好的，可对话的Agent：
      > autogen_agentchat.agents中的AssistantAgent
    - 3.引入跟OpenAI API客户端兼容的接口，跟Ollama联动调用本地大模型：
      > autogen_ext.models.openai中的OpenAIChatCompletionClient
      - 不只是有OpenAI API客户端，还有别的客户端
        ![不只是有OpenAI API客户端，还有别的客户端-1](/images/learning/autogen/393d1e31572c4a2a.png)
    - 4.初始化OpenAI客户端（适配Ollama本地模型）：
      > OpenAIChatCompletionClient
      - api_key不必须指定（随便给值）；
      - 非openai的模型，需要指定模型能力model_capabilities
    - 5.实例化Agent
      > AssistantAgent，设置名字和初始配置（就是OpenAIChatCompletionClient）
  - 异步操作
    > 参考文件：code_3.3.1_在AutoGen中实现异步调用.py
    - 1.引入asyncio库支持异步操作
    - 2.异步调用，定义异步函数main，在函数中调用`ageny.run()`方法，传入用户提问
    - 3.使用await关键字，等待大模型返回结果，程序不会阻塞。
    - 4.运行异步事件循环：`asyncio.run(main())`
    - 5.协程函数——异步执行定义的函数，当程序执行到这里，不会停滞等待，而是调用“事件循环evet loop”来接收这个任务，程序去执行其他任务，直到函数结果返回且程序正在“闲置”才会再继续执行。
      ![5.协程函数——异步执行定义的函数，当程序执行到这里，不会停滞等待，而是调用“事件循环evet loop”来接收这个任务，程序去执行其他任务，直到函数结果返回且程序正在“闲置”才会再继续执行。-1](/images/learning/autogen/ab7a47a25ba5d384.png)
      - `async def`  定义的函数，被调用时候不会立即执行，返回协程对象，当使用await语句 “等待” ，这个协程对象才会执行
        ![async def 定义的函数，被调用时候不会立即执行，返回协程对象，当使用await语句 “等待” ，这个协程对象才会执行-1](/images/learning/autogen/0de3b106375c282c.png)
      - `asyncio.run()`也是协程函数的一种，内部自动执行了await，不需要再使用await执行。
        ![asyncio.run也是协程函数的一种，内部自动执行了await，不需要再使用await执行。-1](/images/learning/autogen/9dd087fb61135af8.png)
    - 6.并发执行——`asyncio.gather(*tasks)`，并行调度多个协程，等待所有任务完成。
  - 增强服务
    - 1.缓存机制——`@cached()`  异步函数被 @ cached 装饰后，将返回结果进行缓存，Cache.MEMORY指定内存缓存。
      ![1.缓存机制——@cached 异步函数被 @ cached 装饰后，将返回结果进行缓存，Cache.MEMORY指定内存缓存。-1](/images/learning/autogen/492c53e516f40bd4.png)
    - 2.并发执行任务——`asyncio.create_task()`   启动每一个`async_generate()`  函数的调用作为一个后台任务。允许全部任务立即执行，不需要等待前一个任务。
      ![2.并发执行任务——asyncio.create_task 启动每一个async_generate 函数的调用作为一个后台任务。允许全部任务立即执行，不需要等待前一个任务。-1](/images/learning/autogen/4fa36ab2f705342d.png)
      - 问题：和`ageny.run()`有什么区别？？——答：在一个任务时候，`ageny.run()`是串行，任务一个一个执行`asyncio.create_task()`是并发，执行全部任务。
        ![问题：和ageny.run有什么区别？？——答：在一个任务时候，ageny.run是串行，任务一个一个执行asyncio.create_task是并发，执行全部任务。-1](/images/learning/autogen/7d3611ea9e45710c.png)
        ![问题：和ageny.run有什么区别？？——答：在一个任务时候，ageny.run是串行，任务一个一个执行asyncio.create_task是并发，执行全部任务。-2](/images/learning/autogen/4ad8e1617c77f1a5.png)
    - 3.超时控制：`wait_for()`
      ![3.超时控制：wait_for-1](/images/learning/autogen/9670c6c6333fc9b8.png)
