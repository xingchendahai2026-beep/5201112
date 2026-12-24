---
累计专注秒: 58
---
- 1.Anaconda Navigator——python的软件集成包，可以配置虚拟环境
  - 1.1创建虚拟环境
    ![1.1创建虚拟环境-1](/images/learning/autogen/09a50ff0be93b12e.png)
    ![1.1创建虚拟环境-2](/images/learning/autogen/6d73f5767fa4d8f2.png)
    > 使用python虚拟环境（只有在这里面打开程序才开始使用虚拟环境）
  - 2.2使用JupyterLab进行python开发
    ![2.2使用JupyterLab进行python开发-1](/images/learning/autogen/304d275e25312df9.png)
    - 2.2.1点击Launch启动服务，监听8888端口
    - 2.2.2点击anaconda_prompt，进入Anaconda 命令行
      ![2.2.2点击anaconda_prompt，进入Anaconda 命令行-1](/images/learning/autogen/7e746dae40424b64.png)
    - 2.2.3 查看运行的JupyterLab服务
      ![2.2.3 查看运行的JupyterLab服务-1](/images/learning/autogen/3748d4d0485046be.png)
      > jupyter server list
    - 2.2.4打开浏览器进入[http://localhost:8888](http://localhost:8888/)  输入命令行中的 token 密钥。进入服务，进行python开发——<mark style="background-color:#fef3c7;"> **Shift + Enter** </mark>开始执行代码
      ![2.2.4打开浏览器进入http://localhost:8888 输入命令行中的 token 密钥。进入服务，进行python开发——Shift + Enter开始执行代码-1](/images/learning/autogen/172c61a3765a8505.png)
      ![2.2.4打开浏览器进入http://localhost:8888 输入命令行中的 token 密钥。进入服务，进行python开发——Shift + Enter开始执行代码-2](/images/learning/autogen/d025c84b193401cb.png)
- 2. Ollma——简化本地运行大语言模型（LLM）
  - 2.1下载模型——`ollama pull 模型名字`
  - 2.2运行模型——`ollama run 模型名称`
  - 2.3使用自己下载的模型——<mark style="background-color:#fef3c7;"> **需要先注册到ollama** </mark>
    - 2.3.1放到指定文件夹——D:\AIApp\Ollama_models
      ![2.3.1放到指定文件夹——D:\AIApp\Ollama_models-1](/images/learning/autogen/78758eb96ba899c5.png)
    - 2.3.2注册到ollama
      - 第一步：新建文件Modelfile，记事本编辑FROM D:\AIApp\Ollama_models\qwen2.5-0.5b-instruct-q4_k_m.gguf
      - 第二步：开始注册（其中qwen2.5-0.5b  就是注册后的名称）——`ollama create qwen2.5-0.5b -f Modelfile`
    - 2.3.3检查是否注册成功——`ollama list`
    - 2.3.4 运行模型——`ollama run 模型名称`
- 3. OpenAI 客户端：本质上是一个  **Python 库，通过 ** `pip install openai` ** 装进 Anaconda 环境里。** 作用是让 **用 Python 代码 去跟“兼容 OpenAI 接口格式”的 AI 服务对话。**
  - 3.1 安装OpenAI 客户端——`pip install openai`
  - 3.2调用 OpenAI 官方云端服务（需要外网、需要付费）
    > from openai import OpenAI
    > client = OpenAI(api_key="sk-...")  # 默认连 [api.openai.com](http://api.openai.com/)
  - 3.3连接ollama调用本地大模型——通过 base_url 参数修改请求的目标地址。只要目标服务提供 **兼容 OpenAI 格式的 API** ，这个库就能通用，且<span style="color:#ef4444;"> **Ollama** </span>  **恰好提供了这样一个兼容接口** 。
    > from openai import OpenAI
    > 关键：修改 base *url 指向本地 Ollama，api* key 随便填
    >         client = OpenAI(
    >         base_url='[http://localhost:1143](http://localhost:1143/)4/v1',
    >         api_key='ollama',
    >         )
    >
    > 调用你在 Ollama 中已经 pull 下来的模型
    >         response = client.chat.completions.create(
    >         model='qwen2.5-0.5b',  # 换成你本地已有的模型名
    >         messages=[{'role': 'user', 'content': '你好'}]
    >         )
    >         print(response.choices[0].message.content)
  - 3.4调用非OpenAI模型云端服务——智普为例子：<span style="color:#ef4444;">区别是需要指定 url</span>
    ![3.4调用非OpenAI模型云端服务——智普为例子：区别是需要指定 url-1](/images/learning/autogen/9abc9584532a9329.png)
- 4.大模型聚合平台：通过集成多种AI模型，提供统一的访问接口。、
  - 4.1 OpenRouter . ai ：海外的模型聚合平台——集成商业和开源大模型API（收费）
  - 4.2 硅基流动（SiliconFlow）：国内平台——集成开源大模型（免费，部分收费）
- 5.AutoGen：简化Agent开发流程
  - 1.主要模块
    - 1.1Core层：基于Actor模型，支持异步通信
    - 1.2AgentChat层：支持定义对话Agent，组建多个Agent，流程控制
    - 1.3 Extensions扩展包：第三方扩展组件，包括第三方LLM组件、代码执行器、工具（Tools）、预制Agent等
    - 1.4Magnetic-One：通用的多智能体应用程序，用于网页浏览、代码执行、文件处理等自动任务。构建在Extensions层的magnetic_one组件上
    - 1.5 AutoGen Studio ：开发多Agent应用的 Agent程序
    - 1.6 AutoGen Bench：评估性能和基准测试套件。
