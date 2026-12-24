- 普通类：
  ![普通类：-1](/images/java-notes/java-se/mubu_ba9ebbe41caaf0676beb.png)
  > 用户自定义
  - 类和对象
    > 在Java中，必须先设计类，才能获得对象。
    - 类(设计图):是对象共同特征的描述;
    - 对象:是真实存在的具体东西。
      - 如何得到类的对象
        > 类名 对象名= new 类名();                               Phone p= new Phone();
      - 如何使用对象
        > 访问属性:`对象名.成员变量`            访问行为:`对象名.方法名(...)`
  - 如何定义类
    - 规则
      - 1.类名首字母建议大写，需要见名知意，驼峰模式。
      - 2.一个Java文件中可以定义多个class类，且只能一个类是public修饰，而且public修饰的类名必须成为代码文件名
      - 3.实际开发中建议还是一个文件定义一个class类。
      - 4.成员变量的完整定义格式是:   `修饰符 数据类型 变量名称=初始化值;`一般无需指定初始化值，存在默认值，
    - public class 类名{  1 ， 2 ， 3 ， 4 ，5}
      - 1、成员变量(代表属性,一般是名词》
        ![1、成员变量代表属性,一般是名词》-1](/images/java-notes/java-se/mubu_72ba4cb4ab63f01f92fb.png)
      - 2、成员方法(代表行为，一般是动词)
        ![2、成员方法代表行为，一般是动词-1](/images/java-notes/java-se/mubu_ee0c7a286a319fdbdd6b.png)
      - 3、构造方法
        > 构造方法也叫作构造器、构造函数。创造对象的时候，由虚拟机自动调用，给成员变量进行初始化的。
        - <span style="color:#ef4444;">构造方法的作用：  创造对象的时候，由虚拟机自动调用，给成员变量进行初始化的。</span>
        - 特点:
          - 1.方法名与类名相同，大小写也要一致
          - 2.没有返回值类型，连void都没有
          - 3.没有具体的返回值(不能由return带回结果数据)
        - 注意点：
          - 1.如果我们没有写任何的构造方法虚拟机会提供一个空参构造方法
          - 2.带参构造方法：当定义了 构造方法 无论 空参 还是 带参 虚拟机都不会再提供 空参构造方法
          - 3<span style="color:#ef4444;">.实际写代码时，空参构造和带参构造都要写上，防止程序出错</span>
          - 4.<span style="color:#ef4444;">构造方法的重载：带参构造方法，和无参数构造方法，两者方法名相同，但是参数不同，这叫做构造方法的重载</span>
      - 4、代码块
        - 代码块的分类:
          - 1.局部代码块
            > 提前结束变量的生命周期(已淘汰)
          - 2.构造代码块
            ![2.构造代码块-1](/images/java-notes/java-se/mubu_6d27058a3449201800cc.png)
            > 抽取构造方法中的重复代码(不够灵活)
          - <span style="color:#ef4444;">3.静态代码块</span>
            ![3.静态代码块-1](/images/java-notes/java-se/mubu_873e4f4054043015d701.png)
            > 数据的初始化
            - 格式：`static{  }`
            - 特点：需要通过 <span style="color:#ef4444;">static关键字 </span>修饰，随着 <span style="color:#ef4444;">类的加载而加载</span>，并且<span style="color:#ef4444;">自动触发</span>、<span style="color:#ef4444;">只执行一次</span>
            - <span style="color:#ef4444;">使用场景:在类加载的时候，做一些数据初始化的时候使用。</span>
      - 5、内部类
        ![5、内部类-1](/images/java-notes/java-se/mubu_9f2bc66396bc6115d9f8.png)
        > 写在一个A类 里面的B类 ，B类就叫做 内部类 。B类表示的事物是A类的一部分，且B单独存在没有意义
        > ​比如:汽车的发动机，ArrayList的选代器，人的心脏等等
        - <span style="color:#ef4444;">内部类的访问特点</span>
          - 内部类可以直接访问外部类的成员，包括私有
          - 外部类要访问内部类的成员，必须创建对象
        - 成员内部类
          ![成员内部类-1](/images/java-notes/java-se/mubu_fd937641dae9e94aa239.png)
          > 写在成员位置的，属于外部类的成员，     成员内部类可以被一些修饰符所修饰，比如:private，默认，protected，public，static等
          > ​在成员内部类里面，JDK16之前不能定义静态变量，JDK16开始才可以定义静态变量
          - 获取成员内部类对象
            ![获取成员内部类对象-1](/images/java-notes/java-se/mubu_c387efb060f92dd4c3a2.png)
            - 方式一：在外部类中编写方法，对外提供内部类的对象。
              ![方式一：在外部类中编写方法，对外提供内部类的对象。-1](/images/java-notes/java-se/mubu_525cf7dfd385ae0d9426.png)
              ![方式一：在外部类中编写方法，对外提供内部类的对象。-2](/images/java-notes/java-se/mubu_b5db68ed099074f4531b.png)
            - 方式二：直接创建格式:    `外部类名.内部类名 对象名=外部类对象.内部类对象;`
              ![方式二：直接创建格式: 外部类名.内部类名 对象名=外部类对象.内部类对象;-1](/images/java-notes/java-se/mubu_28167787fdb60f72ff20.png)
              ![方式二：直接创建格式: 外部类名.内部类名 对象名=外部类对象.内部类对象;-2](/images/java-notes/java-se/mubu_113a3ba43861c34a37e0.png)
              > `Outer.Inter oi = new Outer().new Inner();`
          - 内存图
            ![内存图-1](/images/java-notes/java-se/mubu_e25e1c8319c7dc9837e8.png)
        - 静态内部类
          ![静态内部类-1](/images/java-notes/java-se/mubu_38a0dd7df255dfd66f93.png)
          ![静态内部类-2](/images/java-notes/java-se/mubu_46556633f48df4e26ab7.png)
          > 静态内部类是一种特殊的成员内部类。静态内部类只能访问外部类中的  静态变量 和 静态方法 ，如果想要访问  非静态 的需要创建外部类的对象
          - <span style="color:#ef4444;">静态内部类只能访问外部类中的  静态变量 和 静态方法</span>
          - 创建静态内部类得对象的格式：       `外部类名.内部类名  对象名 = new 外部类名.内部类名();`
          - 调用静态方法的格式：       `外部类名.内部类名.方法名();`
          - 调用非静态方法的格式：先创建对象，用对象调用。
        - 局部内部类
          - 1.将 内部类 定义在 方法 里面就叫做 局部内部类，类似于 方法里面的 局部变量
          - 2.外界是无法 直接使用，需要在 方法内部 创建 对象 并使用。
          - 3.该类可以 直接 访问 外部类 的 成员，也可以访问 方法内 的 局部变量。
        - 匿名内部类
          ![匿名内部类-1](/images/java-notes/java-se/mubu_17656ce639eb84371df7.png)
          > 匿名内部类本质上就是隐藏了名字的内部类。
          - 使用对象：   继承\实现       方法重写      创建对象
          - 1.什么是匿名内部类？                       隐藏了名字的内部类，可以写在成员位置，也可以写在局部位置，
          - 2.匿名内部类的格式?                          `new  类名或者接口名 () {重写方法;}`
          - 3.格式的细节                                       包含了继承或实现，方法重写，创建对象。整体就是一个类的子类 对象或者接口 的 实现类对象
          - 4.使用场景
            - 当方法的参数是接口或者类时，以接口为例，可以传递这个接口的实现类对象
            - 如果实现类只要使用一次，就可以用匿名内部类简化代码，
          - 5.底层代码
            ![5.底层代码-1](/images/java-notes/java-se/mubu_bf87945dd3fecc427940.png)
            ![5.底层代码-2](/images/java-notes/java-se/mubu_4444b9d593f9edbf468a.png)
  - 对象的内存图
    - 1.java的内存分配
      ![1.java的内存分配-1](/images/java-notes/java-se/mubu_d7e399a6a665971ffb02.png)
      ![1.java的内存分配-2](/images/java-notes/java-se/mubu_0c688abb957ce619a304.png)
    - 2.一个对象一个引用的内存图
      ![2.一个对象一个引用的内存图-1](/images/java-notes/java-se/mubu_3525e90e5e0ba220e6d8.png)
      ![2.一个对象一个引用的内存图-2](/images/java-notes/java-se/mubu_b6e1f80eab3d4c656b55.png)
    - 3.两个引用指向同一个对象
      ![3.两个引用指向同一个对象-1](/images/java-notes/java-se/mubu_fb0fec6fd6d355fb9396.png)
      ![3.两个引用指向同一个对象-2](/images/java-notes/java-se/mubu_e21bdb02ea96bf0b68ab.png)
      ![3.两个引用指向同一个对象-3](/images/java-notes/java-se/mubu_80cffc401508cc507ddc.png)
      ![3.两个引用指向同一个对象-4](/images/java-notes/java-se/mubu_7414782ca6c4c4dabb70.png)
  - this关键字：
    - 不加this，就近原则：谁离我近，我就用谁
      ![不加this，就近原则：谁离我近，我就用谁-1](/images/java-notes/java-se/mubu_1cecc9d665f3da20fb28.png)
      ![不加this，就近原则：谁离我近，我就用谁-2](/images/java-notes/java-se/mubu_ad22a125992abdc7b5df.png)
    - <span style="color:#ef4444;">this作用：可以区别成员变量和局部变量</span>
      ![this作用：可以区别成员变量和局部变量-1](/images/java-notes/java-se/mubu_b2f14a2e3ca3623d4420.png)
      > 成员变量:类中方法外的变量                        局部变量:方法中的变量
      - 成员变量:类中方法外的变量
      - 局部变量:方法中的变量
    - 3.this的本质和内存图
      - <span style="color:#ef4444;">本质：代表方法调用者的地址值</span>
      - 内存原理
        ![内存原理-1](/images/java-notes/java-se/mubu_b02b728f7921e37bae32.png)
        ![内存原理-2](/images/java-notes/java-se/mubu_8a1a2764e2e1feabb3cc.png)
  - 特殊类：
    - JavaBean类：
      > JavaBean类是一种特殊的类，通常用于封装数据和逻辑，并遵循一定的命名和使用约定。它可以是用户自定义的类，也可以是库或框架提供的具体类。
      - 标准JavaBean类：
        > 描述 一类事物 叫做 Javabean类
        - 1.类名需要见名知意；
          > Girlfriend，Phone，Student
        - 2.成员变量使用private修饰
          > 私有的成员变量，只能在本类中使用，其他类无法使用
        - 3.提供至少两个构造方法：      无参构造方法   +  带全部参数的构造方法
          > 创造对象的时候，由虚拟机自动调用，给成员变量进行初始化的。
        - 4.成员方法： 提供每一个成员变量对应的setXxx()/getxxx()； 如果还有其他行为，也需要写上
          ![4.成员方法： 提供每一个成员变量对应的setXxx/getxxx； 如果还有其他行为，也需要写上-1](/images/java-notes/java-se/mubu_e4ec1250f89e6ee14336.png)
          ![4.成员方法： 提供每一个成员变量对应的setXxx/getxxx； 如果还有其他行为，也需要写上-2](/images/java-notes/java-se/mubu_8c81534fa6e41ea0c2cb.png)
          > set方法:给成员变量赋值get方法:对外提供成员变量的值
    - 测试类：
      > 用来检查其他类是否书写正确，带有main方法的类，是程序的入口
    - 工具类：
      ![工具类：-1](/images/java-notes/java-se/mubu_312cae5170a29d2c6376.png)
      ![工具类：-2](/images/java-notes/java-se/mubu_329e43127c965cbc8003.png)
      > 不是用来描述一类事物的，而是帮我们做一些事情的类。
      - 特点：
        - 1.类名见名知意
        - 2.私有化构造方法
          ![2.私有化构造方法-1](/images/java-notes/java-se/mubu_3a2105a548f17c783deb.png)
          > 目的:为了不让外界创建他的对象
        - 3.方法定义为静态
          ![3.方法定义为静态-1](/images/java-notes/java-se/mubu_85e4e58029667ef22cf5.png)
          > 需要定义为静态的，方便调用
    - 抽象类（‌abstract Class）‌‌
      > ‌abstract 修饰 。无法被实例化的类，‌只能作为 基类 供 其他类 继承。需要使用时，创建其子类的对象即可
      - 定义：
        - 抽象方法:  将共性的行为(方法)抽取到父类之后。 由于每一个子类执行的内容是不一样，
        - 所以， 在父类中 <span style="color:#ef4444;">不能确定 具体的方法体</span> 该方法就可以定义为抽象方法。
        - 抽象类:如果一个类中存在抽象方法，那么该类就<span style="color:#ef4444;">必须</span>声明为 抽象类
      - 格式：
        - 抽象方法的定义格式：`public abstract 返回值类型 方法名(参数列表);`
        - 抽象类的定义格式：    `public abstract class 类名{}`
      - <span style="color:#ef4444;">抽象类和抽象方法的注意事项</span>
        - 1.抽象类不能实例化（不能创建对象）
        - 2.抽象类中 <span style="color:#ef4444;">不一定 有</span> 抽象方法，有 抽象方法 的 类 <span style="color:#ef4444;">一定是 </span>抽象类
        - 3.可以有构造方法(也可以有set和get方法,方便子类使用)
        - <span style="color:#ef4444;">4.抽象类的 子类，要么 重写 抽象类中的 所有抽象方法  要么是抽象类</span>
      - <span style="color:#ef4444;">抽象类的作用是什么样的?</span>
        - 1.抽取共性时，无法确定方法体，就把方法定义为抽象的。
        - 2.强制让子类按照某种格式重写，抽象方法所在的类，必须是抽象类。
    - 最终类（‌final Class）‌
      > 不可以被继承的类。‌
- 系统类：
  - 预定义类
    > 由Java标准库提供的类，‌例如String、‌Integer和ArrayList等。‌
    - Math类
      ![Math类-1](/images/java-notes/java-se/mubu_4a5780245cb9769c202a.png)
      > 1.Math:帮助我们进行数学计算的工具类                   2.里面的方法都是静态的。
      - `abs()`  获取参数的绝对值
        ![abs 获取参数的绝对值-1](/images/java-notes/java-se/mubu_3c4d67dc04cdab948f5b.png)
        > bug：以int类型为例，取值范围：  -2147483648 ~ 2147483647如果没有正数与负数对应，那么传递负数结果有误 -2147483648 没有正数与之对应，所以abs结果产生bug
      - `pow()`   获取a的b次幂
        ![pow 获取a的b次幂-1](/images/java-notes/java-se/mubu_1381babf1b7dbf3c0b15.png)
        > 细节：第二个参数可以是 0 ~ 1之间的小数。
      - `sqrt()`       开根号
        > 建议：第二个参数，一般大于等于1的正整数
      - `ceil()`     向上取整法（进一法）
        ![ceil 向上取整法（进一法）-1](/images/java-notes/java-se/mubu_e32bad775f48ad9123b0.png)
        > 向 正无穷大 方向获取距离最近的整数
      - `floor()`     向下取整法 （去尾法）
        ![floor 向下取整法 （去尾法）-1](/images/java-notes/java-se/mubu_6784f0fe2f3dd74b3c10.png)
        > 向 负无穷大 方向获取距离最近的整数
    - System类
      ![System类-1](/images/java-notes/java-se/mubu_48cf16f2c95196565e61.png)
      > System也是一个工具类，提供了一些与系统相关的方法
      - `exit( int类型参数 )`
        ![exit int类型参数-1](/images/java-notes/java-se/mubu_2af0805dc124c33a5f92.png)
        > 方法的形参：（状态码）int类型的
        - 0：表示当前虚拟机是正常停止
        - 非0：表示当前虚拟机异常停止
      - *`currentTimeMillis`* `()；`  返回当前系统时间
        ![currentTimeMillis； 返回当前系统时间-1](/images/java-notes/java-se/mubu_a1f5df951e5a978297b4.png)
        > 返回当前系统的时间毫秒值形式根据时间 来 判断 语法 运行的快慢
      - `arraycopy(数据源数组，起始索引，目的地数组，起始索引，拷贝个数)`      数组拷贝
        - 细节：
          - 1.如果数据源数组和目的地数组 都是 基本数据类型，那么两者的类型必须保持一致，否则会报错
          - 2.在拷贝时候需要考虑数组的长度，如果超出范围也会报错
          - 3.如果数据源数组和 目的地数组都是  引用数据类型，那么 子类类型 可以 赋值给 父类类型
    - `System.` *`out`* `.println();`
      > 细节：System：类名            out：静态变量                  System.out：获取打印的对象                 参数：表示是打印的内容核心逻辑；    当我们打印一个对象的时候，底层会调用对象的 `toString方法` ，把对象变成字符串。然后再打印在控制台上，打印完毕换行处理
    - Runtime类
      ![Runtime类-1](/images/java-notes/java-se/mubu_0fa795c5ffc1c8a0a761.png)
      > 它提供了关于Java虚拟机运行时的环境信息，并允许程序与其运行时环境进行交互。
      - `exec(String command)`    运行cmd命令
        ![execString command 运行cmd命令-1](/images/java-notes/java-se/mubu_26f625031735fa247b5e.png)
        - 运行cmd命令   shutdown ：关机加上参数才能执行
        - 参数：    -s：默认在一分钟之后关机                  -s -t 指定时间：指定关机时间                -a ：取消关机操作          -r ：关机并重启
    - Object类
      ![Object类-1](/images/java-notes/java-se/mubu_aafdc7cf230b39d8b0cf.png)
      > 0bject是Java中的顶级父类。所有的类都直接或间接的继承于0bject类。            0bject类中的方法可以被所有子类访问。
      - 顶级父类中 只有 无参构造
        > public object()       空参构造
      - 成员方法
        ![成员方法-1](/images/java-notes/java-se/mubu_f40f88a19eddef021447.png)
        ![成员方法-2](/images/java-notes/java-se/mubu_cd32ba906591ac3e9def.png)
        > Objects是一个对象工具类，提供了一些操作对象的方法
        - `toString()`          返回对象的字符串表示形式（<span style="color:#ef4444;">地址值</span>）
          > 已经重写过 toString（）方法的类：String        Integer     Double             Array（所有的数组类型，如int[], String[]等使用时。要调用`Arrays.toString()` ）
          > Date（在java.util.Date中）      File         所有的Collection类（如List, Set, Map等）
          - toString方法的结论：如果我们打印一个对象，想要看到属性值的话，
          - 那么就重写 toString 方法就可以了再重写的方法中，把对象的属性值进行拼接
        - `equals(对象1，对象2)`      比较两个对象是否相等
          ![equals对象1，对象2 比较两个对象是否相等-1](/images/java-notes/java-se/mubu_55e0a1f875df7cc91726.png)
          > Object中的equals比较的是地址值。如果想要比较属性值，需要重写equals方法
          - <span style="color:#ef4444;">不同情况不同分析</span>
            - 1.因为equals方法是被 s 调用的，而s是字符串所以equals 要看String类中的字符串中的equals方法，
            - 先判断参数是否为字符串如果是 字符串，在比较 内部的属性但是如果 参数 不是字符串，直接返回false
            - 2.因为 equals 方法是被sb调用的，而sb是 StringBuilder类型 所以这里的 equals方法
            - 要看StringBuilder中的 equals方法那么在 StringBuilder中，没有重写equals方法使用的是 Object中的
            - 在Object中默认是使用 ==号 比较两个对象的地址值而此处的 s 和 sb 记录的地址值是不一样的，所以结果为 false
        - `clone(int a)`         对象克隆（浅克隆）
          ![cloneint a 对象克隆（浅克隆）-1](/images/java-notes/java-se/mubu_92eaf58f77c8c2942299.png)
          > 浅克隆：不管对象内部的属性是基本数据类型还是引用数据类型，都完全拷贝过来
          > 深克隆：基本数据类型拷贝过来；        字符串复用引用；       数据类型会重新创建新的
          - 注意点：
            - 方法在底层会帮我们创建一个对象，并把原对象中的数据拷贝过去
            - 书写细节：1.重写Object中的clone方法        2.让JavaBean类实现Cloneable接口        3.创建原对象并调用clone就可以了
    - BigInteger类
      ![BigInteger类-1](/images/java-notes/java-se/mubu_d014724a9a75987f690f.png)
      - 获取对象方法：
        ![获取对象方法：-1](/images/java-notes/java-se/mubu_bc82d522ae4e964d6eb7.png)
        > 对象一旦创建内部的数据不能发生改变
        - 构造方法：
          - `BigInteger(int num,Random rnd)`         获取随机大整数，范围：[0~2的num次方-1]
          - `BigInteger(String val)`               获取指定的大整数
            > 细节：字符串中必须是整数，否则会报错
          - `BigInteger(String val，int radix)`    获取指定进制的大整数
            > 细节：1.字符串中的数字必须是整数
            > ​2.字符串中的数字必须要跟进制吻合
            > ​比如二进制中，那么只能写0和1，写其他的就报错
        - 静态方法    `BigInteger bd5 = BigInteger.valueOf(16);`   静态方法获取BigInteger的对象，内部有优化
          > 细节： 1.能表示范围比较小，在long的取值范围之类，如果超出long的范文就不行了
          > ​                  2.在内部对常用的数字： -16 ~ 16进行了优化，已经创建好了对象，不需要重新new。
      - 使用方法：
        - 1.如果BigInteger表示的数字没有超出long的范围，可以用静态方法获取。
        - 2.如果BigInteger表示的超出long的范围，可以用构造方法获取。
        - 3.对象一旦创建，BigInteger内部记录的值不能发生改变。
        - 4.只要进行计算都会产生一个新的BigInteger对象
      - 常见操作：
        ![常见操作：-1](/images/java-notes/java-se/mubu_f3712c521f00383cf848.png)
        - 加:add      减:subtract      乘:multiply          除:divide、divideAndRemainder
        - 比较:equals、max、min      次幂:pow
        - 转成整数:intValue、longValue
      - 底层存储方式：
        - 对于计算机而言，其实是没有数据类型的概念的，都是0101010101.
          ![对于计算机而言，其实是没有数据类型的概念的，都是0101010101.-1](/images/java-notes/java-se/mubu_dcb36bead3eb1b18d742.png)
        - 数据类型是编程语言自己规定的。
    - BigDecimal类
      > 作用：表示较大的小数和解决小数运算精度失真问题，
      - 对象获取
        ![对象获取-1](/images/java-notes/java-se/mubu_389a3bf6893226894ea9.png)
        ![对象获取-2](/images/java-notes/java-se/mubu_a6ae6f491f94d632dc8e.png)
      - 通过传递字符串表示的小数来创建对象
        > 通过传递double类型的小数来创建对象，不精确，不建议使用
      - 常见操作
        ![常见操作-1](/images/java-notes/java-se/mubu_9b005dc15e9c4931fd53.png)
      - 细节:
        - 1,如果要表示的数字不大，没有超出doub1e的取值范围，建议使用静态方法
        - 2.如果要表示的数字比较大，超出了double的取值范围，建议使用构造方法
        - 3.如果我们传递的是0~10之间的整数，包含0，包含10，那么方法会返回已经创建好的对象，不会重新new
  - 操作数组的工具类-Arrays
    - 方法：
      - `public static String toString(数组)`                                                   把数组拼接成一个字符串
      - `public static int binarySearch(数组，查找的元素)`                          二分查找法查找元素·
        > 细节1：数组必须是有序的，而且必须是升序
        > ​细节2：查找返回值为索引。
        > ​细节3：如果没有这个数，返回值为 -插入点-1（插入点：应该放的地方）      eg：22比数组最大值还大，应该放到最后一位，索引为4。返回值就是 -6-1 为 -7
      - `public static T[] copyOf(原数组，新数组长度)`                                   拷贝数组
        > 细节1：如果拷贝的长度比原数组短，拷贝部分数组
        > ​细节2：如果拷贝的长度和原数组相等，拷贝全部数组
        > ​细节3：如果拷贝的长度比原数组长，拷贝全部数组后，其余部分补上0
      - `public static T[] copyOfRange(原数组，起始索引，结束索引)`  拷贝数组（指定范围）
        > 包头不包尾，包左不包右
      - `public static void fill(数组,元素)`                                                              填充数组
      - `public static void sort(数组)`                                                                     按照默认方式进行数组排序
      - `public static void sort(数组，排序规则)`                                              按照指定的规则排序
        > 1.排序规则：调用了Comparator<Integer>接口：
        > 2.注意点  ： -1-数组必须为 Integer类型      -2-o1 - o2为升序； o2 - o1为降序
        > 3.compare方法的形式参数：参数一 o1: 表示在无序序列中，遍例得到每一个元素。   参数二 o2: 有序序列中的元素
        > ​4.返回值：负数：表示当前要插入的元素是小的，放在插入点前面
        > ​                  正数：表示当前要插入的元素是大的，放在插入点后面
        > ​                   0 ：   表示当前插入的元素和现在的元素是一样的，也放在后面
  - 包装类
    - 1.什么是包装类?
      ![1.什么是包装类?-1](/images/java-notes/java-se/mubu_a64733e4067fe31ce13e.png)
      - 基本数据类型对应的引用类型（对象）
    - 2.JDK5以后对包装类新增了什么特性?
      - <span style="color:#ef4444;">自动装箱、自动拆箱</span>
    - 3.获取包装类对象
      - 现在如何获取包装类对象
        - 不需要new，不需要调用方法，直接赋值即可
          ![不需要new，不需要调用方法，直接赋值即可-1](/images/java-notes/java-se/mubu_d7622319d9f731d876e2.png)
      - JDK5之前
        ![JDK5之前-1](/images/java-notes/java-se/mubu_3fd93819f85a7e296524.png)
    - 4.Integer包装类的细节：
      - 实际开发中，<span style="color:#ef4444;">-128~127之间的数据，用的比较多</span>。如果每次使用都是new对象，那么太浪费内存了
      - 所以，提前把这个范围之内的每一个数据都创建好对象<span style="color:#ef4444;">（地址值相同）</span>
      - 如果要用到了不会创建新的，而是返回已经创建好的对象。
      - <span style="color:#ef4444;">超过整个范围，java会在底层new一个新的对象（地址值不同）</span>
    - 5.成员方法
      ![5.成员方法-1](/images/java-notes/java-se/mubu_81f59b9acafdbbedcc19.png)
      - `parseXxx();`  方法             将字符串类型的     转成 对应类型的数据
        ![parseXxx; 方法 将字符串类型的 转成 对应类型的数据-1](/images/java-notes/java-se/mubu_850f1cf61ba7922a74d2.png)
        - 1.强类型语言:每种数据在java中都有各自的数据类型
        - 2.在计算的时候，如果不是同一种数据类型，是无法直接计算的
        - 3.     8种包装类当中，<span style="color:#ef4444;">除了character</span>都有对应的parseXxx的方法，<span style="color:#ef4444;">进行类型转换</span>
    - <span style="color:#ef4444;">6.用于键盘录入使用</span>
      - `nextLine();` 获取一整行的数据。返回值为 <span style="color:#ef4444;">String类型</span>
      - 需要使用什么类型，就使用`parseXxx();`  方法，获取对应类型数据
  - 字符串类
    - 1. String 类
      > 表示字符串的类，定义了很多操作字符串的方法
      - 注意点：
        - 1.字符串对象的内容是不会发生改变的，它的对象在创建后不能被更改。
          ![1.字符串对象的内容是不会发生改变的，它的对象在创建后不能被更改。-1](/images/java-notes/java-se/mubu_5215f25df9023fe552b7.png)
          > 底层使用字节数组进行存储内容，即使修改字符串内容，实际上也是创建一个新的字符串对象
          - String类内部使用一个`private final char[]（在JDK9后是byte[]）`来存储字符，并且 **没有提供任何公共方法** 来修改这个数组里的值。
        - 2.String是Java定义好的一个类。定义在java.lang 包中所以使用的时候不需要导包。
          > String类被final修饰 ， 所以String类不能被继承，防止子类破坏其不可变性。
        - 3.Java 程序中的所有字符串文字(例如“abcdefg”)。都被实为此类的对象。
        - 4.java变量可以重新被赋值，但是变量的地址会发生改变。
          ![4.java变量可以重新被赋值，但是变量的地址会发生改变。-1](/images/java-notes/java-se/mubu_af9f702e5d05e0b78c20.png)
          > String str 这个变量在栈内存中，存储的是一个指向堆内存中String对象的地址
      - 创建String对象的两种方式
        - 直接赋值    ：`String name = "王勃";·`
          ![直接赋值 ：String name = "王勃";·-1](/images/java-notes/java-se/mubu_cc6a402ca2ab35a3d278.png)
          > 只有常量池中有  **完全一致**  的字符串，直接赋值会复用字符串常量池中的字符串
          - 当使用双引号直接赋值时，系统会检查 该字符串 在<span style="color:#ef4444;"> 字符串常量池</span> 中是否存在，<span style="color:#ef4444;">不存在:创建新的     存在:复用</span>
          - <span style="color:#ef4444;"> 字符串常量池</span>：直接赋值方法获取的字符串对象 会放到同一个地方 称为  <span style="color:#ef4444;"> 字符串常量池（也是在堆内存内部）</span>。
          - <span style="color:#ef4444;">注意：  直接赋值的只会在 字符串常量池    里面创建；new出来的会在  字符串常量池 和 堆内存 中都创建。</span>
        - new               ：`String str = new String();`
          ![new ：String str = new String;-1](/images/java-notes/java-se/mubu_44bc8f04737e833c4dd2.png)
          ![new ：String str = new String;-2](/images/java-notes/java-se/mubu_db396cd02941c5459b6c.png)
          ![new ：String str = new String;-3](/images/java-notes/java-se/mubu_820f635d0c739001f17f.png)
          > new 出来的对象放在   会同时在  字符串常量池  和  堆内存 中 创建一个新的对象，同时如果字符串常量池里面有 完全一致的  字符串，就会复用。         注意：  字符串常量池 和 new 出来的对象 都在堆内存中
          - <span style="color:#ef4444;">构造方法：</span>
            > 空白：string()       字符串：string(string original)      字符数组：string(char[] chs )              字节数组：string(byte[] chs )
            - `public string()`                                      创建空白字符串，不含任何内容
            - `public string(string original)`        根据传入的字符串，创建字符串对象
              > 传递一个字符串，根据传递的字符串内容再创建一个新的字符串对象
            - `public string(char[] chs )`                根据字符数组，创建字符串对象
              ![public stringchar chs 根据字符数组，创建字符串对象-1](/images/java-notes/java-se/mubu_6cd4da77fe9913241fa6.png)
              > 用法： 字符串不可以更改，不能重新赋值，要修改字符串的内容，转成字符数组，改完内容后才转成字符串。
              > abc  --->  {'a','b','c'}  ----> {'Q','b','c'}  ---->"Qbc"
            - `public string(byte[] chs )`                根据字节数组，创建字符串对象
              ![public stringbyte chs 根据字节数组，创建字符串对象-1](/images/java-notes/java-se/mubu_98c83cae816fb89b2ec4.png)
              > 应用场景：以后在网络当中传输的数据其实都是字节信息我们一般要把字节信息进行转换，转成字符串，此时就要用到这个构造了
            - `public String(byte[] bytes, int offset, int length) {}`      根据字节数组，创建字符串对象
              ![public Stringbyte bytes, int offset, int length {} 根据字节数组，创建字符串对象-1](/images/java-notes/java-se/mubu_3d5b8ec95cad5a603cbd.png)
              > offset：开始索引         length：截取的长度，也是字符串的长度
      - 字符串的方法
        ![字符串的方法-1](/images/java-notes/java-se/mubu_01ec10c295a2aca6f7ba.png)
        > 链式编程：当我们在调用一个方法的时候，不需要用变量接收他的结果，可以继续调用其他方法
        - 比较
          > “==”    基本类型中比较的是 数据值；引用数据类型比较的是地址值。              字符串： str1.equals(str2);   完全一样                       str1. equalslgnoreCase(str2);               忽略大小写
          - `boolean equals方法(要比较的字符串)`                        完全一样结果才是true，否则为false
          - `boolean equalslgnoreCase(要比较的字符串)`         忽略大小写的比较
        - 长度：                         `public int length();`                                   返回此字符串的长度
          ![长度： public int length; 返回此字符串的长度-1](/images/java-notes/java-se/mubu_7aab88887895df4e2831.png)
          > 数组的长度： 数组名.length                        字符串的长度：字符串对象.length()
        - 单个字符：               `public char charAt(int index);`           根据索引返回字符
          ![单个字符： public char charAtint index; 根据索引返回字符-1](/images/java-notes/java-se/mubu_205185e2f873353a9210.png)
        - 返回字符数组 ：  `public char[] tocharArray():`                  将当前字符串转换成字符数组返回
          ![返回字符数组 ： public char tocharArray: 将当前字符串转换成字符数组返回-1](/images/java-notes/java-se/mubu_0fa4a7e64ad209bfa602.png)
        - 截取：
          > substring(),     一个参数，代表从该索引到末尾。    两个参数，代表，从左到右，但是不包括右边
          - `String substring(int beginindex, int endindex)`               截取
            ![String substringint beginindex, int endindex 截取-1](/images/java-notes/java-se/mubu_463e3f397ed2afd1ba9d.png)
            > 注意点:包头不包尾，包左不包右                                         只有返回值才是截取的小串
          - `String substring(int beginindex)`                            截取到末尾
            ![String substringint beginindex 截取到末尾-1](/images/java-notes/java-se/mubu_f82391db6e963ceafce3.png)
        - 替换：          `String replace(旧值,新值)`               替换
          ![替换： String replace旧值,新值 替换-1](/images/java-notes/java-se/mubu_cd7aa473c711d8a0fd1c.png)
          > 注意点:只有返回值才是替换之后的结果
        - 其他
          ![其他-1](/images/java-notes/java-se/mubu_871a722d10c8df20e79d.png)
          - 分割：      `public string[] split(String regex)`    把字符串按照某个字符串内容分割，并返回字符串数组回来
          - 包含：  `public boolean contains(charSequence s )`                     判断字符串中是否包含了某个字符串
          - 开头： `public boolean startsWith(String prefix);`      判断是否以某个字符串内容开头    是则返回true，反之返回false
          - 结尾： `public boolean endsWith(String suffix);`      判断是否以某个字符串内容结尾    是则返回true，反之返回false
    - <span style="color:#ef4444;">2.StringBuilder 类</span>
      > 一个可变的操作字符串的容器。   可以高效的拼接字符串，还可以将容器里面的内容反转。
      > ​因为stringBuilder是Java已经写好的类。java在底层对他做了一些特殊处理。打印对象不是地址值而是 属性值。
      - StringBuilder 可以看成是一个<span style="color:#ef4444;">容器</span>，创建之后里面的内容是可变的
        > 作用:提高字符串的操作效率
        > 如果没有变量参与，字符串直接相加，编译后就是拼接之后的结果，会复用串池中的字符串如果有变量参与，会创建新的字符串，浪费内存
      - StringBuilder 运行原理： 系统会预估 字符串拼接之后的总大小，将要拼接的内容都放到数组中，此时也是产生一个新的字符串
      - 构造方法，获取对象
        - <span style="color:#ef4444;">`public StringBuilder()`</span>                                   创建一个空白可变字符串对象，不含有任何内容
          ![public StringBuilder 创建一个空白可变字符串对象，不含有任何内容-1](/images/java-notes/java-se/mubu_0404fa01c479cf4ab2fa.png)
        - `public StringBuilder(String str)`            根据字符串的内容，来创建可变字符串对象
          ![public StringBuilderString str 根据字符串的内容，来创建可变字符串对象-1](/images/java-notes/java-se/mubu_f59c3d905d33c146a402.png)
      - 其他方法
        > 链式编程：当我们在调用一个方法的时候，不需要用变量接收他的结果，可以继续调用其他方法
        - `public StringBuilder append (任意类型)`             添加数据，并返回对象本身
          ![public StringBuilder append 任意类型 添加数据，并返回对象本身-1](/images/java-notes/java-se/mubu_dcb555ae79b7e0428d6d.png)
          ![public StringBuilder append 任意类型 添加数据，并返回对象本身-2](/images/java-notes/java-se/mubu_ea2bb7f32f905a2ecb75.png)
          > 添加完数据，返回是他对象本身，可以使用链式编程：    `sb.append("aaa").append("bbb").append("ccc").append("ddd");`
        - `public StringBuilder reverse()`                                 反转容器中的内容
          ![public StringBuilder reverse 反转容器中的内容-1](/images/java-notes/java-se/mubu_f4ee523fb0e0e8cc468a.png)
          ![public StringBuilder reverse 反转容器中的内容-2](/images/java-notes/java-se/mubu_fe138ac90a6984b6014c.png)
        - `public int length()`                                                                返回长度(字符出现的个数)
          ![public int length 返回长度字符出现的个数-1](/images/java-notes/java-se/mubu_2c1c7f1428714e6938b6.png)
        - `public String toString()`                                             通过toString0就可以实现把StringBuilder转换为String
          ![public String toString 通过toString0就可以实现把StringBuilder转换为String-1](/images/java-notes/java-se/mubu_eed1cd3ab2c4e0e6cad4.png)
    - 3.StringJoiner 类
      > IDK8出现的一个可变的操作字符串的容器，可以高效，方便的拼接字符串
      - Stringjoiner 概述
        - Stringjoiner跟StringBuilder一样，也可以看成是一个 容器，创建之后里面的内容是可变的。
        - 作用:提高字符串的操作效率，而且代码编写<span style="color:#ef4444;">特别简洁</span>，但是目前市场上很少有人用。
      - 构造方法
        > StringJoiner（间隔符号）；  ||   StringJoiner（间隔符号，开始符号，结束符号）；
        - `public StringJoiner(间隔符号)`                                                         创建一个StringJoiner对象，指定拼接时的间隔符号
          ![public StringJoiner间隔符号 创建一个StringJoiner对象，指定拼接时的间隔符号-1](/images/java-notes/java-se/mubu_1b6abb11f34c7e9068c8.png)
        - `public Stringjoiner(间隔符号，开始符号，结束符号)`                 创建一个Stringjoiner对象，指定拼接时的间隔符号开始符号、结束符号
          ![public Stringjoiner间隔符号，开始符号，结束符号 创建一个Stringjoiner对象，指定拼接时的间隔符号开始符号、结束符号-1](/images/java-notes/java-se/mubu_fcbded6b246a8a3bca03.png)
      - 其他方法
        - `public StringJoiner add (添加的内容)`      添加数据，并返回对象本身
          ![public StringJoiner add 添加的内容 添加数据，并返回对象本身-1](/images/java-notes/java-se/mubu_f34236ccbc1bb5494983.png)
        - `public int length()`                                         返回长度(字符出现的个数)
          ![public int length 返回长度字符出现的个数-1](/images/java-notes/java-se/mubu_b05821576b2c83f8d5e0.png)
          > 所有字符，包括"[]"和" , "还有 “空格” 和  “字符”
        - `public String toString()`                       返回一个字符串（该字符串就是拼接之后的结果)
          ![public String toString 返回一个字符串（该字符串就是拼接之后的结果-1](/images/java-notes/java-se/mubu_491bd4622fe3684082c6.png)
    - 4.字符串的底层原理
      - 扩展底层原理1:字符串存储的内存原理
        - 直接赋值会复用字符串常量池中的
        - new出来不会复用，而是开辟一个新的空间
      - 扩展底层原理2:==号比较的到底是什么?
        - 基本数据类型比较数据值
        - 引用数据类型比较地址值
      - 扩展底层原理3:字符串拼接的底层原理
        > 结论:  如果很多字符串变量拼接，不要直接+。 在底层会创建多个对象，    浪费时间，   浪费性能。
        - 如果没有变量参与，都是字符串直接相加，编译之后就是拼接之后的结果，会复用串池中的字符串。
          ![如果没有变量参与，都是字符串直接相加，编译之后就是拼接之后的结果，会复用串池中的字符串。-1](/images/java-notes/java-se/mubu_45488518c16337cddbe3.png)
        - 如果有变量参与，会创建新的字符串，浪费内存。
          ![如果有变量参与，会创建新的字符串，浪费内存。-1](/images/java-notes/java-se/mubu_721152160e4531ac3485.png)
          ![如果有变量参与，会创建新的字符串，浪费内存。-2](/images/java-notes/java-se/mubu_0fbf4bef9ab57fef5592.png)
          ![如果有变量参与，会创建新的字符串，浪费内存。-3](/images/java-notes/java-se/mubu_2464fb0a1a1adedcc0a6.png)
      - 扩展底层原理4:StringBuilder提高效率原理图
        > 字符串拼接的时候，如果有变量:
        > ​JDK8以前:系统底层会自动创建一个StringBuilder对象，然后再调用其append方法完成拼接。拼接后，再调用其toString方法转换为String类型，而toString方法的底层是直接new了一个字符串对象。
        > ​JDK8版本:系统会预估要字符串拼接之后的总大小，把要拼接的内容都放在数组中，此时也是产生一个新的字符串。
        - 所有要拼接的内容都会往StringBuilder中放，不会创建很多无用的空间，节约内存
      - 扩展底层原理5:StringBuilder源码分析
        - ·默认创建一个长度为16的字节数组
        - ·添加的内容长度小于16，直接存
        - ·添加的内容大于16会扩容(原来的容量*2+2)
        - ·如果扩容之后还不够，以实际长度为准
