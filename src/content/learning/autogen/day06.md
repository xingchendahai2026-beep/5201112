---
累计专注秒: 79
---
- 一、AgentChat模块：给多个Agent提供平台，支持Agent间的协作、消息传递和复杂任务处理（<span style="color:#ef4444;">下面就是各种Agent类介绍，也支持自定义Agent</span>）
  ![一、AgentChat模块：给多个Agent提供平台，支持Agent间的协作、消息传递和复杂任务处理（下面就是各种Agent类介绍，也支持自定义Agent）-1](/images/learning/autogen/725e7ba48d215606.png)
  - 消息层（Data）——邮件
    > ChatMessage类：AgentChat消息核心。下面全是他的子类
    - 1. TextMessage类（<span style="color:#22c55e;">邮件</span>）：对消息进行封装——发件人source，内容content。
      ![1. TextMessage类（邮件）：对消息进行封装——发件人source，内容content。-1](/images/learning/autogen/62a24e42f7750e61.png)
    - 2. MultiModalMessage 包含图片和其他信息的邮件
      ![2. MultiModalMessage 包含图片和其他信息的邮件-1](/images/learning/autogen/5421e59e259404fc.png)
      ![2. MultiModalMessage 包含图片和其他信息的邮件-2](/images/learning/autogen/2b77d36b22cdaa32.png)
    - 3. VideoSurfer：观看视频获取信息的Agent。
  - 智能体层（Agent ）——接收邮件——>理解邮件内容——>回复邮件
    - 1. AssistantAgent类：创建Agent角色并完成指定任务
      - 1.1  on_messages：<span style="color:#22c55e;">Agent收件箱</span>，负责接收消息思考后进行响应（接收包含ChatMessage对象<span style="color:#fbbf24;">（TextMessage 是 ChatMessage 的子类）</span>的列表，返回一个Response对象）。同时会记住对话内容，所以每次只需要传递新消息。
        ![1.1 on_messages：Agent收件箱，负责接收消息思考后进行响应（接收包含ChatMessage对象（TextMessage 是 ChatMessage 的子类）的列表，返回一个Response对象）。同时会记住对话内容，所以每次只需要传递新消息。-1](/images/learning/autogen/b929d52711848954.png)
      - 1.2 on_messages_stream：通过流的方法处理用户请求，输出包含Agent处理用户请求全部过程
        ![1.2 on_messages_stream：通过流的方法处理用户请求，输出包含Agent处理用户请求全部过程-1](/images/learning/autogen/e7b4604929d08609.png)
      - 1.3 description：功能介绍
      - 1.4 name：Agent唯一标识
    - 2. UserProxyAgent：模拟用户行为Agent，用户输入作为回应
    - 3. AutoEvent：内部事件（<mark style="background-color:#fef3c7;">群聊</mark>），用于Agent内部的消息传递和事件通知，实现对自身行为管理和协调，以及对工具调用的控制。也可以展示给用户进行交互
      - 3.1 ToolCallRequestEvent：当Agent调用工具，生成ToolCallRequestEvent事件，在Agent内部流转，触发对应逻辑，实现工具调用。
      - 3.2 ToolCallRequestEvent：工具调用完后生成ToolCallRequestEvent事件，包含结果信息带回Agent。
    - 4. 日志机制：集成Python的 logging模块
      ![4. 日志机制：集成Python的 logging模块-1](/images/learning/autogen/825980e0c7a4abd5.png)
      ![4. 日志机制：集成Python的 logging模块-2](/images/learning/autogen/64162e8c4f989079.png)
  - 工具层（Tool ）
    ![工具层（Tool ）-1](/images/learning/autogen/848b007fa530ca97.png)
    - 1. AutoGent内部工具
      - 1.1自动反思工具结果 —— `reflect_on_tool_use=True`
        ![1.1自动反思工具结果 —— reflect_on_tool_use=True-1](/images/learning/autogen/c72d07d9f3127170.png)
      - 1.2  FunctionTool：将自定义Python工具代码  转换成  工具函数，让Agent清楚需要提供那些信息和结构
        ![1.2 FunctionTool：将自定义Python工具代码 转换成 工具函数，让Agent清楚需要提供那些信息和结构-1](/images/learning/autogen/d7b16ee620b71fb0.png)
        ![1.2 FunctionTool：将自定义Python工具代码 转换成 工具函数，让Agent清楚需要提供那些信息和结构-2](/images/learning/autogen/bc2a1d6fe305c304.png)
        > AutoGent自动运行这个工具，这里展示过程
      - 1.3  HTTP（HttpTool类）：提供执行HTTP请求能力，使得Agent可以和外部服务进行交互，获取或者发送数据。用于集成第三方API或者从网络资源获取信息。
    - 2.  外部API
      - 山河API——[随机一言诗词名句 - API 文档 - 山河云免费API接口](https://api.shanhe.kim/template/home/xianyu/doc.php?id=71)  免费不用注册
        ![山河API——随机一言诗词名句 - API 文档 - 山河云免费API接口 免费不用注册-1](/images/learning/autogen/e5e4b5e1b2c74bd7.png)
- (空)
