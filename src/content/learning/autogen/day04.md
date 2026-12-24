---
累计专注秒: 297
---
- 查看ollama有那些模型——`ollama list`
  > 不是下载的模型，需要先加载到模型库，然后才能查看和运行
  - 下载——ollama pull <模型名>:标签
    ![下载——ollama pull :标签-1](/images/learning/autogen/61f55ff511466ccc.png)
  - 运行模型——ollama run
  - 查看运行中模型——ollama ps
  - 停止运行中的模型——ollama stop <模型名>
  - 删除本地模型——ollama rm <模型名>
- ollama将自定义模型加载到本地库
  - 第一步： **`创建 Modelfile`** ：这是一个文本文件，用于描述模型的来源和配置。
  - **第二步：指定模型路径** ：在 Modelfile 中使用 FROM 指令指向你的模型文件或目录。
    - **导入单文件 GGUF** ：FROM /path/to/your/model.gguf。
    - **导入 Safetensors 目录** ：FROM /path/to/your/safetensors_directory。
  - **第三步：执行创建命令** ：在 Modelfile 所在目录，运行`ollama create <你起的模型名> -f Modelfile`。
  - **第四步：验证** ：创建成功后，`ollama run <你起的模型名>` 即可运行。该模型也会出现在 `ollama list` 的输出中。
- 查看jupyter启动的服务——`jupyter server list`
  ![查看jupyter启动的服务——jupyter server list-1](/images/learning/autogen/069c06a6ef6c808d.png)
  > 启动后访问[localhost:8888](http://localhost:8888), 可能要输入密码，就是命令行的token部分
  - 注意：Anaconda Navigator关闭jupyter有时候也不会自动关闭，需要手动关闭
    - 查看端口——`jupyter notebook list`
    - 关闭端口——`jupyter notebook stop 8888`
      ![关闭端口——jupyter notebook stop 8888-1](/images/learning/autogen/cfd46aee447a76d9.png)
- 启动AutoGen Studio图形化界面——`autogenstudio ui --port 8080`
- (空)
