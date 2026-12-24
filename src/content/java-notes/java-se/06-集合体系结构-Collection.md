- Collection是单列集合的 <mark style="background-color:#fef3c7;"> **祖宗接口** </mark>，它的功能是全部单列集合都可以继承使用的。
  ![Collection是单列集合的 祖宗接口，它的功能是全部单列集合都可以继承使用的。-1](/images/java-notes/java-se/mubu_83c2ca68dee982fbee17.png)
  ![Collection是单列集合的 祖宗接口，它的功能是全部单列集合都可以继承使用的。-2](/images/java-notes/java-se/mubu_0e9f22c8b4a6e1e0adb0.png)
  > 注意点： Collection是一个接口，我们不能直接创建它的对象 所以，现在我们学习他的方法时，只要创建他的实现类对象 实现类：ArrayList 等
  > `​Collection<E> coll = new ArrayList<>();    E是任意数据类型`
  - 方法：
    - public boolean add(E e)                           添加
      > 细节1：如果我们要往List系列集合中添加数据，那么方法永远返回true       因为List系列是允许元素重复的。
      > ​细节2：如果我们要往Set系列集合中添加数据，       如果当前添加元素不存在，方法返回true，表示添加成功       如果当前要添加的元素存在，方法返回false，表示添加失败。       因为Set系列的集合不允许重复
    - public void clear()                                        清空
    - public boolean remove(E e)                     删除
      > 细节1：因为Collection参数里面定义的是共性的方法（E e），所以此时不能通过索引进行删除      只能通过元素的对象进行删除。
      > ​细节2：方法会有一个布尔类型的返回值，删除成功返回true，删除失败返回false       如果要删除的元素不存在，就会删除失败
    - public boolean contains(Object obj)    判断是否包含
      > 细节：底层是依赖equals方法进行判断是否存在所以，原来的equals方法，比较的是两边的地址；如果集合中存储的是自定义对象（引用数据类型），也想通过contains方法来判断是否包含，那么在 JavaBean类中，一定要重写equals方法 ，比较两边的属性值（String类中已经重写过了，可以直接使用）
    - public boolean isEmpty()                         判断是否为空
    - public int size(E e)                                       集合长度
  - Collection的遍历方式：
    - 迭代器遍历：
      - 迭代器在遍历集合的时候是不依赖索引的
      - 迭代器在Java中的类是Iterator，迭代器是集合专用的遍历方式。
      - Collection集合获取迭代器：`Iterator<E> iterator()   返回选代器对象，默认指向当前集合的0索引`
        > Iterator<String> it = coll.iterator();
      - Iterator中的常用方法：
        - `boolean hasNext()   判断当前位置是否有元素，有元素返回true，没有元素返回false`
          > it.hasNext()
        - `E next()            获取当前位置的元素，并将选代器对象移向下一个位置。`
          > String str = it.next();
      - 使用方法：
        ![使用方法：-1](/images/java-notes/java-se/mubu_04a687f675155edbed4e.png)
      - 迭代器的四个细节:
        - 1.如果当前位置没有元素，还要强行获取（使用 `next()` 方法获取元素），会报错`NoSuchElementException`
        - 2.选代器遍历完毕，指针不会复位
          > 指针指向最后一个元素的后面一个空元素的位置，调用`hasNext()`方法返回值为`false`，想要再次使用迭代器，需要再次获取迭代器对象`Iterator<String> it2 = coll.iterator();`
        - 3.循环中只能用一次next方法
        - 4.迭代器遍历时，不能用集合的方法进行增加或者删除。如果实在要删除，那么可以用迭代器提供的 remove 方法进行删除
          > it.remove();
    - 增强for遍历
      - 介绍：
        - 增强for的底层就是迭代器，为了简化选代器的代码书写的。
        - 它是JDK5之后出现的，其内部原理就是一个Iterator选代器
      - 适用范围：所有的单列集合和数组才能用增强for进行遍历。
      - 格式：for(元素的数据类型 变量名:数组或者集合){  }
        > `for ( String s : list ){ system.out.println( s ); //s就是数组或集合的元素`
        > 快速生成方式：    `集合的名字 + for`     回车
      - 细节：
        - 1. “s ” 其实是一个第三方变量，在循环的过程中依次表示集合中的每一个数据
        - 2. 修改增强for中的变量，不会改变集合中原本的数据。
    - Lambda表达式遍历
      - 方法：`default void forEach(Consumer<? super T> action);    结合lambda遍历集合`
        > 底层原理：`forEach()`底层，其实会自己遍历集合，依次得到每一个元素把得到的每一个元素，传递给下面的 `accpt 方法
        > "s"` 依次表示集合中的每一个数据
      - 匿名内部类形式
        > `coll.forEach(new Consumer<String>(){``@Override``public void accept(String s) {
        >         System.` *`out`* `.println(s);    }
        > });`
      - Lambda表达式--完整格式：
        > `coll.forEach((String s)-> {
        >         System.` *`out`* `.println(s);    }
        > );`
      - Lambda表达式--简写格式：`coll.forEach((String s)->  System.` *`out`* `.println(s));`
        > 参数的类型可以不写，如果只有一个参数，小括号可以不写方法体中只有一行代码，大括号，分号，return 可以不写，但是要同时不写
- List集合也是一个<mark style="background-color:#fef3c7;">接口</mark>，继承了Collection接口。
  ![List集合也是一个接口，继承了Collection接口。-1](/images/java-notes/java-se/mubu_f74aaeefb52b0dc05000.png)
  > 不能直接创建List对象，需要创建实现这个接口的 实现类对象              `List<E> list = new ArrayList<>();  //E泛型，代表任意引用数据类型`
  - 特点
    - 有序:存和取的元素顺序一致有索引；
    - 有索引：可以通过索引操作元素可重复；
    - 可重复：存储的元素可以重复
  - `List集合`的特有方法
    - 1.`Collection`的方法`List`都继承了
    - 2.`List集合` 因为有索引，所以多了很多索引操作的方法
      - <mark style="background-color:#fde8e8;">void  Collections.reverse()，对List集合进行反转；没有返回值</mark>
      - `void add(int index,E element)`    在此集合中的指定位置插入指定的元素
        > 细节：原来索引上的元素会往后移
      - `E remove(int index)`               删除指定索引处的元素，返回被删除的元素
        > List系列集合中的两个删除的方法：1.直接删除元素；  2.通过索引进行删除。
        > 调用方法时候，方法出现了重载现象，优先调用实参和形参类型一致的方法。
        > 如果要删除元素，需要先将基本类型int手动装箱为Integer
      - `E set(int index,E element)`        修改指定索引处的元素，返回被修改的元素
      - `E get(int index)`                 返回指定索引处的元素
  - `List集合`的遍历方式
    - 遍历方式的种类：
      - 迭代器遍历
        ![迭代器遍历-1](/images/java-notes/java-se/mubu_2f176171d064e9eb8d90.png)
      - 列表迭代器遍历（ --迭代器的子接口）
        ![列表迭代器遍历（ --迭代器的子接口）-1](/images/java-notes/java-se/mubu_bd960f668ad3ec0e3a3b.png)
      - 增强for遍历
        ![增强for遍历-1](/images/java-notes/java-se/mubu_9f346407b6e9fd4421cc.png)
      - Lambda表达式遍历
        ![Lambda表达式遍历-1](/images/java-notes/java-se/mubu_02c2d1ff1eb077f6cd4c.png)
      - 普通for循环(因为List集合存在索引)
        ![普通for循环因为List集合存在索引-1](/images/java-notes/java-se/mubu_f253dd620af2a7a314e2.png)
    - <span style="color:#ef4444;">各种遍历方式的优劣：</span>
      - 在遍历的过程中需要删除元素，请使用选代器；
      - 在遍历的过程中需要添加元素，请使用列表迭代器；
      - 仅仅想遍历，那么使用增强for或Lambda表达式；
      - 如果遍历的时候想操作索引，可以用普通for。
  - List集合分支——实现类
    - ArrayList集合是一个<mark style="background-color:#fef3c7;">类</mark>。实现了 List集合
      > 创建 ArrayList集合    ArrayList<E> list = new ArrayList<>();
      - 集合特点：
        - 集合长度可变
        - 可以存引用数据类型
        - 基本数据类型封装成  包装类
      - 方法
        ![方法-1](/images/java-notes/java-se/mubu_88e66f3d99bea13b4969.png)
      - 底层原理：
        ![底层原理：-1](/images/java-notes/java-se/mubu_687c8721d4f38463b5d8.png)
        ![底层原理：-2](/images/java-notes/java-se/mubu_0fe892b873f92b4b52ce.png)
        - 1.利用空参创建的集合，在底层创建一个默认长度为0的数组；
        - 2.添加第一个元素时，底层会创建一个新的长度为10的数组；
        - 3.如果数组存满时，会扩容1.5倍，再满再次扩容1.5倍；
        - 4.如果一次添加多个元素，1.5倍还放不下，则新创建数组的长度以实际为准。
      - <span style="color:#ef4444;">注意点：集合长度可变，意味着无论循环增加或者减少都需要改变集合长度，且减少时候，后面的元素会自动补全</span>
        - 当减少集合元素时，集合的长度也变少，此时利用集合长度作为循环条件就会出错
          ![当减少集合元素时，集合的长度也变少，此时利用集合长度作为循环条件就会出错-1](/images/java-notes/java-se/mubu_41b6a9757fddcb64e41f.png)
          ![当减少集合元素时，集合的长度也变少，此时利用集合长度作为循环条件就会出错-2](/images/java-notes/java-se/mubu_61e6f4a7b46643949af0.png)
    - LinkedList集合是一个<mark style="background-color:#fef3c7;">类</mark>。实现了 List集合
      - 底层数据结构 是双链表，查询慢，增删快，但是如果操作的是首尾元素，速度也是极快的。
        ![底层数据结构 是双链表，查询慢，增删快，但是如果操作的是首尾元素，速度也是极快的。-1](/images/java-notes/java-se/mubu_d10c11d304b07154dcbf.png)
      - LinkedList本身多了很多直接操作首尾元素的特有API
        ![LinkedList本身多了很多直接操作首尾元素的特有API-1](/images/java-notes/java-se/mubu_04e55df023a584105b7d.png)
      - 底层原理：
        ![底层原理：-1](/images/java-notes/java-se/mubu_91ad564c1d8fa0336417.png)
        ![底层原理：-2](/images/java-notes/java-se/mubu_d7b736b7a6414d9f3128.png)
        ![底层原理：-3](/images/java-notes/java-se/mubu_69a50c32793f4c290488.png)
- Set集合也是一个<mark style="background-color:#fef3c7;">接口</mark>，继承了Collection接口
  > Set也是一个接口，不能直接创建的对象，要创建其子类的对象           `Set<String> s = new HashSet<>();`
  - Set系列集合的特点
    - 无序：存取顺序不一致
    - 不重复：可以去除重复
    - 无索引：没有带索引的方法，所以不能使用普通for循环遍历，也不能通过索引来获取元素
    - <span style="color:#ef4444;">Set集合的方法上基本与Collection的 API一致</span>
  - Set集合分支——实现类
    - HashSet:无序、不重复、无索引
      > 保证去重：重写hashcode和equals方法。
      > 无序：数据存入数组中时，先根据哈希值找数组索引index，如果是null，存入；不是null，挂在 老元素的 后面，但是输出时，确是从数组的0索引开始输出，至上而下依次输出链表。导致输入和输出顺序不同。
      > 无索引：同上，每个数组索引对应的元素可能是一个也可能是多个，也可能是null，无法判断。
      - 底层原理
        ![底层原理-1](/images/java-notes/java-se/mubu_53a8310b00091e05dd2e.png)
        > `HashSet<E> hs = new HashSet<>();`
        - 1.创建一个默认长度 16，默认加载 0.75的 数组，数组名 table
          > 0.75 是指HashSet在Java中的 加载因子，当哈希表中的条目数量超过了其容量的75%时，它会进行扩容，重新散列。数组扩容成原数组的二倍
        - 2.根据元素的哈希值 跟 数组的长度（默认长度） 计算出 应 存入的位置
          > `int index(数组长度-1) & 哈希值;`
        - 3.判断当前位置是否为`null`，如果是`null`直接存入
        - 4.如果位置 不为`null`，表示有元素，则调用<span style="color:#ef4444;">equals方法</span>比较 属性值
        - 5.一样:不存                  不一样:存入数组，形成链表
          - JDK8以前:   <span style="color:#22c55e;">数组 + 链表</span>  新元素存入数组，老元素 挂 在 新元素 下面
          - JDK8以后:    <span style="color:#ef4444;">数组 + 链表 + 红黑树   </span>新元素直接 挂 在 老元素 下面
        - 6.JDK8以后，当<span style="color:#22c55e;">链表长度超过8</span>，而且<span style="color:#22c55e;">数组长度大于等于64</span>时，自动转换为 <span style="color:#22c55e;">红黑树</span>
        - 7.如果集合中存储的是自定义对象，<span style="color:#ef4444;">必须要重写hashcode和equals方法（保证去重）</span>
    - LinkedHashSet:<span style="color:#ef4444;">有序</span>、不重复、无索引
      > HashSet的子类
      - LinkedHashSet集合
        > `LinkedHashSet<E> lhs = new LinkedHashSet<>();`
        - 底层原理
          ![底层原理-1](/images/java-notes/java-se/mubu_39f9c254ad9aec7f3cbb.png)
          - 有序、不重复、无索引。
            > 这里的有序指的是保证存储和取出的元素顺序一致
          - 原理:底层 数据结构 依然是 哈希表，只是每个元索又额外的多了一个 <span style="color:#ef4444;">双链表 </span>的机制 记录存储的顺序。
    - TreeSet:<span style="color:#ef4444;">可排序</span>、不重复、无索引
      > 可排序:按照元素的默认规则(由小到大)排序。
      - 特点：Treeset集合底层是基于 <span style="color:#ef4444;">红黑树的数据结构</span> 实现排序的，增删改查性能都较好
      - Treeset集合默认的规则
        - 对于数值类型：Integer，Double，默认按照 <span style="color:#ef4444;">从小到大 </span>的顺序进行排序
        - 对于字符、字符串类型：按照字符在 ASCII码表 中的 数字 <span style="color:#ef4444;">升序</span>进行排序
      - Treeset集合自定义排序规则有几种方式·
        > 使用原则:默认使用第一种，如果第一种不能满足当前需求，就使用第二种
        - 方式一：Javabean类实现Comparable接口，指定比较规则
          ![方式一：Javabean类实现Comparable接口，指定比较规则-1](/images/java-notes/java-se/mubu_417128ab48279afd99f5.png)
          > 1.注意：Comparable<> 接口后面跟着泛型，需要指定类型
          > 2.细节：this:表示当前要添加的元素        o:表示已经在红黑树存在的元素
          > 3.返回值：负数:表示当前要添加的元素是小的，存左边*
          > ​                        正数:表示当前要添加的元素是大的，存右边*
          > ​                        0:表示当前要添加的元素已经存在，舍弃
        - 方式二：创建集合时，自定义Comparator比较器对象，指定比较规则
          ![方式二：创建集合时，自定义Comparator比较器对象，指定比较规则-1](/images/java-notes/java-se/mubu_be18d3022e98db4b432a.png)
          > 细节1：Comparator<E> 是一个接口，需要在定义时候，使用匿名内部类，重写里面的`compare()方法`也可进一步改为Lambda形式。
          > 细节2：o1:表示当前要添加的元素     o2：表示已经在红黑树存在的
          > 返回值：元素返回值规则和 方式一   一样
      - TreeSet集合底层代码逻辑
        ![TreeSet集合底层代码逻辑-1](/images/java-notes/java-se/mubu_31c8ed7af973fd9d86a2.png)
        ![TreeSet集合底层代码逻辑-2](/images/java-notes/java-se/mubu_34b4e0cf44b8145e590a.png)
        ![TreeSet集合底层代码逻辑-3](/images/java-notes/java-se/mubu_9cf67d5d5207d5f9b697.png)
- 哈希值
  - 说明
    - 根据`hashCode方法`算出来的int类型的整数
    - 该方法定义在`0bject类`中，所有对象都可以调用，<mark style="background-color:#fef3c7;">默认 </mark>使用  <mark style="background-color:#fef3c7;">地址值</mark> 进行计算
    - <span style="color:#ef4444;">一般情况下，会重写</span><span style="color:#ef4444;">`hashCode方法`</span><span style="color:#ef4444;">，利用对象内部的 </span><mark style="background-color:#fef3c7;">属性值</mark><span style="color:#ef4444;"> 计算哈希值</span>
  - 对象的 哈希值 特点
    - ·如果没有<span style="color:#ef4444;">重写</span>`hashcode方法`，不同对象计算出的 哈希值 是不同的
    - 如果已经<span style="color:#ef4444;">重写</span>`hashcode方法`，不同的对象只要 <mark style="background-color:#fef3c7;">属性值</mark> 相同，计算出的 哈希值 就是一样的
    - 在小部分情况下，不同的 属性值 或者不同的 地址值 计算出来的 哈希值 也有可能一样。(哈希碰撞)
- 泛型
  > 知识点：没有泛型时候，集合如何让存储数据
  > ​1.如果我们没有给集合指定类型，默认认为所有的数据类型都是Object类型
  > ​2.此时可以往集合添加任意的数据类型
  > ​3.坏处：我们在获取数据的时候，无法使用他的特有行为。
  > ​4.此时推出了泛型，可以在添加数据的时候就把类型进行统一
  > ​5.而且我们在获取数据的时候，也省得强转了，非常方便
  - 1.什么是泛型?
    - JDK5引入的特性，可以在编译阶段约束操作的数据类型，并进行检查
  - 2.好处
    > 扩展知识点:java中的泛型是伪泛型      Java文件—>泛型的擦除—>class文件
    - 1.统一数据类型。
    - 2.把运行时期的问题提前到了编译期间，避免了强制类型转换可能出现的异常，因为在编译阶段类型就能确定下来。
  - 3.细节
    - 泛型中不能写基本数据类型
    - 指定泛型的具体类型后，传递数据时，可以传入该类类型或者其子类类型
    - 如果不写泛型，类型默认是0bject
  - 4.泛型可以在很多地方进行定义
    - 类后面——泛型类
      > 在类名后面定义泛型，创建该类对象的时候，确定类型
      - 使用场景:当一个类中，某个变量的数据类型不确定时，就可以定义带有泛型的类
      - 格式：修饰符 class 类名<类型>{}    `public class ArrayList <E> {}`
        > 创建该类对象时，E就确定类型。此处E可以理解为变量，但是不是用来记录数据的，而是记录数据的类型，可以写成:T、E、K、V等
    - 方法上面——泛型方法
      > 在修饰符后面定义方法，调用该方法的时候，确定类型
      - 使用场景：方法中形参类型不确定时
        - 方案①:使用类名 后面 定义的 泛型
          > 所有方法都能 用
        - 方案②:在方法 申明上 定义 自己的泛型
          > 只有本方法能用
      - 格式：修饰符 <类型> 返回值类型 方法名 ( 类型  变量名 ){ }    `public   <T>   void show (T t) { }`
        > 调用该方法时，T就确定类型。此处T可以理解为变量，但是不是用来记录数据的，而是记录类型的，可以写成:T、E、K、V等
    - <span style="color:#ef4444;">接口后面——泛型接口</span>
      > 在接口名后面定义泛型，实现类确定类型，实现类延续泛型
      - 格式:   修饰符 interface  接囗名 <类型> { }         `public interface List<E>{ }`
      - <span style="color:#ef4444;">重点：如何使用一个带泛型的接口</span>
        - 方式1:实现类给出具体类型
          ![方式1:实现类给出具体类型-1](/images/java-notes/java-se/mubu_f1357d8981205a90c7aa.png)
          ![方式1:实现类给出具体类型-2](/images/java-notes/java-se/mubu_a9b3bccbed24888309a4.png)
        - 方式2:实现类延续泛型，创建对象时再确定
          ![方式2:实现类延续泛型，创建对象时再确定-1](/images/java-notes/java-se/mubu_b0d9ca1312a4be30c967.png)
          ![方式2:实现类延续泛型，创建对象时再确定-2](/images/java-notes/java-se/mubu_ca6efd72aadd23b5c0fc.png)
  - 5.泛型的继承和通配符
    - 泛型不具备继承性但是数据具备继承性
      ![泛型不具备继承性但是数据具备继承性-1](/images/java-notes/java-se/mubu_e0d13bbe5f58d4b2024e.png)
      > 1.当泛型指定类型后，只能传递指定的类型数据他的子类对象不能传递；2.但是数据具备继承性在集合中添加数据时候，可以传递其子类对象
    - 泛型的通配符:   `?`
      > ? 也表示不确定的类型,  但他可以进行 类型的 限定
      - `? extend E`    表示可以传递E或者E所有的子类（E代表任意类型）
      - `? super E`       表示可以传递E或者E所有的父类（E代表任意类型）
  - <span style="color:#ef4444;">6.使用场景</span>
    - 定义类、方法、接口的时候，如果类型不确定，就可以定义泛型
    - <span style="color:#ef4444;">如果类型不确定，但是能知道是哪个继承体系中的，可以使用泛型的通配符 " ? "</span>
- Iterator迭代器底层源码
  - 图片
    ![图片-1](/images/java-notes/java-se/mubu_48c8722d7d69668747ee.png)
- Lambda表达式
  - 基本介绍：
    > Lambda表达式有什么使用前提：必须是接口的匿名内部类，接口中只能有一个抽象方法
    - 1、Lambda表达式的基本作用：简化函数式接口的匿名内部类的写法，
    - <span style="color:#ef4444;">2、Lambda表达式有什么使用前提：必须是接口的匿名内部类，接口中只能有一个抽象方法</span>
    - 3、Lambda的好处：Lambda是一个匿名函数，我们可以把Lambda表达式理解为是一段可以传递的代码，它可以写出更简洁、更灵活的代码，作为一种更紧凑的代码风格，使]ava语言表达能力得到了提升，
    - 4.Lambda表达式是JDK 8开始后的一种新语法形式。
  - 函数式编程
    > 而我们要学习的Lambda表达式就是函数式思想的体现。强调做什么，而不是谁去做
    - 函数式编程(Functional programming)是一种思想特点函数式编程思想，
    - 忽略面向对象的复杂语法，强调做什么，而不是谁去做。而我们要学习的Lambda表达式就是函数式思想的体现。
  - Lambda表达式的标准格式
    ![Lambda表达式的标准格式-1](/images/java-notes/java-se/mubu_783655f2086713ed5d13.png)
    - (对应着方法的形参 )    ->    { 对应着方法的方法体}
      > " ->"    固定格式
  - 注意点:
    > 函数式接口:有且仅有一个抽象方法的接口叫做函数式接口，接口上方可以加(@Functionalinterface注解
    - 1.Lambda表达式可以用来简化匿名内部类的书写
    - 2.Lambda表达式只能简化函数式接口的匿名内部类的写法
    - <span style="color:#ef4444;">3.函数式接口:有且仅有一个抽象方法的接口叫做函数式接口，接口上方可以加(</span><span style="color:#ef4444;">@Functionalinterface注解</span><span style="color:#ef4444;">）</span>
  - <span style="color:#ef4444;">Lambda表达式的省略写法</span>
    > 省略核心:可推导，可省略
    - 参数类型可以省略不写，如果<span style="color:#ef4444;">只有一个参数</span>，参数类型可以省略，同时()也可以省略
    - 如果Lambda表达式的方法体<span style="color:#ef4444;">只有一行</span>，大括号，分号，return可以省略不写，需要同时省略
- 在练习时发现需要注意点：
  - 1.复制集合时候，需要一个一个元素复制；<span style="color:#ef4444;">不能直接使用集合的名字赋值，这样赋值的是地址</span>，修改某一个集合中的元素，另一个集合也会改变
  - 2.使用集合的工具类进行拷贝时候，需要目标集合比源集合长度长。
- toArray：将集合转换成数组
  - 使用方法：
    - 1.不带参数的  `toArray()`  方法：这种方式将会把集合中的元素复制到一个Object类型的数组中，并返回该数组。
      ![1.不带参数的 toArray 方法：这种方式将会把集合中的元素复制到一个Object类型的数组中，并返回该数组。-1](/images/java-notes/java-se/mubu_e0768896598a8145a5f4.png)
      > `Object[] array = list.toArray();  // 返回一个Object类型的数组`
    - 2.带参数的   `toArray(T[] a)` 方法：这种方式将会把集合中的元素复制到指定类型（<span style="color:#ef4444;">引用数据类型</span>）的数组中，并返回该数组。
      ![2.带参数的 toArrayT a 方法：这种方式将会把集合中的元素复制到指定类型（引用数据类型）的数组中，并返回该数组。-1](/images/java-notes/java-se/mubu_8a891381c94f75302fac.png)
      > `String[] array = list.toArray(new String[0]);    // 返回一个String类型的数组`
  - 细节：
    - toArray方法在底层会比较集合的长度跟数组的长度两者的大小
    - 如果集合的长度 > 数组的长度 :数据在数组中<mark style="background-color:#fef3c7;">放不下</mark>，此时会根据实际数据的个数，<mark style="background-color:#fef3c7;">重新创建数组</mark>
    - 如果集合的长度 <= 数组的长度:数据在数组中<mark style="background-color:#fef3c7;">放的下</mark>，此时不会创建新的数组，而是<mark style="background-color:#fef3c7;">直接用</mark>
