PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture5> node delivery.js
```text
Member Status: You aren't a member, Your order total is: 42₾, Distance from store is: 6km, Your delivery fee is: 6₾
```
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture5> node delivery.js
```text
Member Status: You are a member, Your order total is: 42₾, Distance from store is: 6km, Your delivery fee is: Free Delivery
```
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture5> node delivery.js
```text
Member Status: You aren't a member, Your order total is: 42₾, Distance from store is: 10km, Your delivery fee is: 8₾
```
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture5> node delivery.js
```text
Member Status: You aren't a member, Your order total is: 65₾, Distance from store is: 10km, Your delivery fee is: Free Delivery
```
```text
As for the logical error that I had encountered at the line 15 I used && - "and" instead of || "or" at first which made it that customers needed to be both memebers and had orders from 50₾ to get free delivery
Example: "Member Status: You aren't a member, Your order total is: 65₾, Distance from store is: 10km, Your delivery fee is: 8₾"
```
