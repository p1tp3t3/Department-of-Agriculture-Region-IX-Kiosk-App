from dataframe import DF
from sklearn.tree import DecisionTreeClassifier as DTC
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

class DecisionTree(DF):
    def __init__(self, path):
        super().__init__(path)
        self.prediction = None
        self.model = DTC()
        self.t = []
    
    def clean_df(self):
        print('clean dataframe')
        
    def trn_tst_df(self, x, y):
        Xtrn, Xtst, Ytrn, Ytst = train_test_split(x, y, 0.2)
        self.set_trn_tst([Xtrn, Xtst, Ytrn, Ytst])
        
    def set_trn_tst(self, s):
        self.t = s
    
    def get_trn_tst(self, i):
        return self.t[i]
    
    def predict(self):
        self.model.predict(self.get_trn_tst(0))
    
    def get_prediction(self):
        return self.prediction
    
    def accuracy(self):
        Ytrn = self.get_trn_tst(2)
        prdct = self.get_prediction()
        
        accuracy_score(Ytrn, prdct)
        