- 打开新的界面（`new java名字();`）
  ![打开新的界面（new java名字;）-1](/images/java-notes/java-se/mubu_7553056757292a1ac3e1.png)
- 基本主键
  - `JFrame`：最外层的窗体
    ![JFrame ：最外层的窗体-1](/images/java-notes/java-se/mubu_6f4622e9be057d1cc43d.png)
    - `JFrame`主窗体 `JFrame`是一个 JavaBean类，里面包含 属性，行为
    - 注意：`JFrame` —— 表示 界面，窗体           窗体的子类—— 也表示 界面，窗体
  - `JMenuBar`：最上层的菜单栏
    ![JMenuBar：最上层的菜单栏-1](/images/java-notes/java-se/mubu_0c0528656f20c9c20578.png)
    - `JMenuBar`：最上层的菜单包含 多个 `JMenu`对象 （选项栏）每个`JMenu`包含 多个 `JMenuItem`对象 （下拉框中的选项）
      ![JMenuBar：最上层的菜单包含 多个 JMenu对象 （选项栏）每个JMenu 包含 多个 JMenuItem对象 （下拉框中的选项）-1](/images/java-notes/java-se/mubu_8301dccfdbeff6b245dc.png)
      ![JMenuBar：最上层的菜单包含 多个 JMenu对象 （选项栏）每个JMenu 包含 多个 JMenuItem对象 （下拉框中的选项）-2](/images/java-notes/java-se/mubu_e2c13735812b48273190.png)
    - 创建过程：先创建`JMenuBar` 的对象—>再创建 `JMenu` 对象—>再创建`JMenuItem` 对象—>
    - 先把`JMenuItem`放到 `JMenu`里面->再把 `JMenu`放到 `JMenuBar` 里面->最后把 `JMenuBar` 添加到整个`JFrame`界面中
  - `JLabel`：管理文字和图片的容器
    ![JLabel：管理文字和图片的容器-1](/images/java-notes/java-se/mubu_dd9c48b74ed24488c0b8.png)
    - 过程：
      - `JLabel`：管理文字和图片的容器先创建`ImageIcon`对象 指定图片位置—> 再创建 `JLabel`对象，
      - 再将`ImageIcon`对象放入`JLabel`对象 中—>再将 `JLabel`对象 放到 `JFrame`界面中默认显示在 界面的正中间
    - 代码：
      - `JLabel name = new JLabel(new ImageIcon("路径"));`     添加图片
        ![JLabel name = new JLabelnew ImageIcon"路径"; 添加图片-1](/images/java-notes/java-se/mubu_94858aaba831c296b6a5.png)
        > 图片路径分为两种：
        >         绝对路径：一定是从盘符开始的。C:\  D:\
        >         相对路径：不是从盘符开始的相对路径相对当前项目而言。
        >         ｜    eg：aaa/bbb在当前目录下，去找aaa文件夹，里面再找bbb文件夹
    - 清空原本已经出现的所有图片:`this.getContentPane().removeAll();`
      ![清空原本已经出现的所有图片:this.getContentPane.removeAll;-1](/images/java-notes/java-se/mubu_89e98122719f11f72a62.png)
  - `JButton`：按钮
    ![JButton：按钮-1](/images/java-notes/java-se/mubu_b7cd4e86153445a9ad7e.png)
    > 按钮所有都设置完，添加完大小位置包括事件，最后再添加到界面中
    - 按钮添加图标：(`.setIcon(new ImageIcon(图标位置)`))
    - 去除按钮的边框：`setBorderPainted(false);`
    - 去除按钮的背景：`setContentAreaFilled(false);`
  - `JTextField`：文本框
    ![JTextField：文本框-1](/images/java-notes/java-se/mubu_4ef1a546afbcad4d6143.png)
    - `.getText();`  获取输入的内容
      ![.getText; 获取输入的内容-1](/images/java-notes/java-se/mubu_80ac3b654318506fcd73.png)
  - `JPasswordField`：密码框
- <span style="color:#ef4444;">隐藏的容器：当创建 </span><span style="color:#ef4444;">`JFrame`</span><span style="color:#ef4444;">对象 时，自动创建</span>
  ![隐藏的容器：当创建 JFrame对象 时，自动创建-1](/images/java-notes/java-se/mubu_3c447d0f8c81d1b0dfd9.png)
  > 所有的东西都是放在这个里面           this.getContentPane() .add()    一般都是这样添加，this代表JFrame这个窗体，add()括号中放要添加的内容
  - 可以通过 窗体`.getContentPane()`获取将要显示的 图片等东西都需要给他（`.add()`），如果没有特殊要求，会默认放到中间位置。
  - 如果要按照指定坐标放置（调用`setBounds（）`方法），需要（全局）取消默认的居中位置（`setLayout(null)`）。
- 界面的基础设置：
  ![界面的基础设置：-1](/images/java-notes/java-se/mubu_64a0d18defeba890507a.png)
  - 设置界面的宽高        `this.setSize(488,500);`
  - 设置界面的标题       `this.setTitle("拼图 注册");`
  - 设置界面置顶       `this.setAlwaysOnTop(true);`
  - 设置界面居中     `this.setLocationRelativeTo(null);`
  - 设置关闭模式         `this.setDefaultCloseOperation(WindowConstants.` *`EXIT_ON_CLOSE`* `);`
    > 可以用 3 代替:关闭界面 时，停止运行程序
  - 设置取消默认居中         `this.setLayout(null);`
- 事件:
  ![事件:-1](/images/java-notes/java-se/mubu_62304bd4fb948ee1389e.png)
  - 包括的内容
    - 1.事件源：按钮，图片，窗体。。。
    - 2.事件：某些操作——如：鼠标点击，鼠标划入。。。
  - 对按钮的操作
    - 给按钮对象设置位置和宽高   `jb1.setBounds(0,0,100,50);`
      > jb1：组件对象，表示你要给那个组件添加事件
    - 给按钮添加事件             `jb1.addActionListener(this);`
      > addActionListener：表示我要给组件添加那个事件监听
    - <span style="color:#ef4444;">绑定监听：需要使用哪种事件就继承那个接口，并实现其抽象方法</span>
      > 当事件源上发生了某个事件，则执行某段代码实现的接口：
      - `KeyListener`（键盘监听）：按下 + 释放   细节：每一个按键对应一个编号(并不是ASCII码)
        ![KeyListener（键盘监听）：按下 + 释放 细节：每一个按键对应一个编号并不是ASCII码-1](/images/java-notes/java-se/mubu_62a77591990fb052496b.png)
        > 给整个界面添加键盘监听事件            `this.addKeyListener(this);`
        - 给整个窗体添加键盘监听
          ![给整个窗体添加键盘监听-1](/images/java-notes/java-se/mubu_ea5adbf30580e82464bd.png)
          - 调用者this：本类对象，当前的界面对象，表示我要给整个界面添加监听
          - addKeyListener:表示要个本界面添加键盘监听参数
          - this：当事件被触发之后，会执行本类中的对应代码
        - 细节1：如果我们按下一个按键没有松开，那么会重复的去调用keyPressed方法
        - 细节2：键盘里面那么多按键，如何进行区分？<span style="color:#ef4444;">每个按键都有一个编号与之对应。</span>
      - `MouseListener`（鼠标监听）：监听完整的鼠标操作（划入->按下不松->松开->单击->划出）
        ![MouseListener（鼠标监听）：监听完整的鼠标操作（划入->按下不松->松开->单击->划出）-1](/images/java-notes/java-se/mubu_d05d92240f1e6e045d52.png)
        ![MouseListener（鼠标监听）：监听完整的鼠标操作（划入->按下不松->松开->单击->划出）-2](/images/java-notes/java-se/mubu_90a4a67b191ef82c3d8d.png)
        ![MouseListener（鼠标监听）：监听完整的鼠标操作（划入->按下不松->松开->单击->划出）-3](/images/java-notes/java-se/mubu_2852dc3048ebc7e889de.png)
        - 鼠标监听（`MouseListener`）接口：
          - 1.给按钮绑定事件：(`.addMouseListener()`)
          - 2.实现的监听：点击（`mouseClicked`）；      按下不松（`mousePressed`）； 松开按钮（`mouseReleased`）；
          - 鼠标划入（`mouseEntered`）；鼠标划出（`mouseExited`）；
          - 3.获得用户所点击的按钮：(`.getSource()`)
        - 要绑定的事件
          - `public void mouseClicked(MouseEvent e) {}`          单击
          - `public void mousePressed(MouseEvent e) {}`       按下不松
          - `public void mouseReleased(MouseEvent e) {}`      松开
          - `public void mouseEntered(MouseEvent e) {}`        划入
          - `public void mouseExited(MouseEvent e) {}`        划出
      - `ActionListener`（动作监听）：动作监听包含 鼠标左键点击 + 空格
        ![ActionListener（动作监听）：动作监听包含 鼠标左键点击 + 空格-1](/images/java-notes/java-se/mubu_edcdb3ad527791752e9a.png)
        ![ActionListener（动作监听）：动作监听包含 鼠标左键点击 + 空格-2](/images/java-notes/java-se/mubu_1c158133ce0cd46ce57c.png)
        - `public void actionPerformed(ActionEvent e) {}`    动作监听事件
          > 获取当前被操作的那个按钮对象           `Object source = e.getSource();`
- 显示弹窗
  ![显示弹窗-1](/images/java-notes/java-se/mubu_7364ecc9a16ff3b90bdf.png)
  > 定义一个方法，需要时候调用这个方法
  - 创建一个弹框对象            `JDialog jDialog = new JDialog();`
  - 给弹框设置大小              `jDialog.setSize(200, 150);`
  - 让弹框置顶                      `jDialog.setAlwaysOnTop(true);`
  - 让弹框居中                     `jDialog.setLocationRelativeTo(null);`
  - 弹框不关闭永远无法操作下面的界面         `jDialog.setModal(true);`
  - 创建Jlabel对象管理文字并添加到弹框当中
    - `JLabel warning = new JLabel(content);`
      > 创建JLabel对象                 content：代表要显示的文字
    - `warning.setBounds(0, 0, 200, 150);`
      > 设置弹窗宽高
    - `jDialog.getContentPane().add(warning);`
      > 把JLabel对象 添加到       弹窗的窗体  里面的  隐藏容器 .getContentPane()中。
  - 让弹框展示出来`jDialog.setVisible(true);`
- 让整个界面显示出来`this.setVisible(true);`
  ![让整个界面显示出来this.setVisibletrue;-1](/images/java-notes/java-se/mubu_4ac725191fb4780542fd.png)
  > 一般放到最后
- 结束语句：关闭当前界面（`this.setVisible(false)`）
